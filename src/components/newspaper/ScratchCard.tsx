import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

type Props = {
  /** The hidden value shown once the foil is scratched away. */
  value: string;
  label: string;
  /** Spoken hint while the card is still covered. */
  actionLabel: string;
  /** Font size of the value, in % of the paper's width. */
  valueSize: number;
};

const REVEAL_AT = 0.5;

function token(el: Element, name: string): string {
  return getComputedStyle(el).getPropertyValue(name).trim();
}

/** Paints the antique bronze foil that covers the value. */
function paintFoil(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) {
  const w = canvas.width;
  const h = canvas.height;
  const deep = token(canvas, "--bronze-deep");
  const mid = token(canvas, "--bronze");
  const light = token(canvas, "--bronze-light");
  const gold = token(canvas, "--gold");

  ctx.globalCompositeOperation = "source-over";
  const base = ctx.createLinearGradient(0, 0, w, h);
  base.addColorStop(0, deep);
  base.addColorStop(0.3, mid);
  base.addColorStop(0.5, light);
  base.addColorStop(0.68, mid);
  base.addColorStop(1, deep);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, w, h);

  // Diagonal reflective highlights.
  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.rotate(-Math.PI / 4);
  const span = Math.hypot(w, h);
  for (const [offset, width, alpha] of [
    [-0.24, 0.1, 0.22],
    [-0.08, 0.03, 0.16],
    [0.2, 0.14, 0.14],
  ] as const) {
    const band = ctx.createLinearGradient(0, offset * span, 0, (offset + width) * span);
    band.addColorStop(0, "transparent");
    band.addColorStop(0.5, gold);
    band.addColorStop(1, "transparent");
    ctx.globalAlpha = alpha;
    ctx.fillStyle = band;
    ctx.fillRect(-span, offset * span, span * 2, width * span);
  }
  ctx.restore();

  // Fine metallic grain.
  const unit = Math.max(1, Math.round(w / 180));
  const grains = Math.round((w * h) / (unit * unit * 5));
  for (let i = 0; i < grains; i++) {
    ctx.globalAlpha = 0.05 + Math.random() * 0.1;
    ctx.fillStyle = i % 2 === 0 ? gold : deep;
    ctx.fillRect(Math.random() * w, Math.random() * h, unit, unit);
  }

  // Thin gold border.
  ctx.globalAlpha = 0.85;
  ctx.strokeStyle = gold;
  ctx.lineWidth = Math.max(1, w * 0.012);
  const inset = w * 0.045;
  ctx.beginPath();
  ctx.roundRect(inset, inset, w - inset * 2, h - inset * 2, w * 0.05);
  ctx.stroke();

  // Small central sparkle.
  const r = w * 0.085;
  ctx.globalAlpha = 0.9;
  ctx.fillStyle = gold;
  ctx.beginPath();
  ctx.moveTo(w / 2, h / 2 - r);
  ctx.quadraticCurveTo(w / 2, h / 2, w / 2 + r, h / 2);
  ctx.quadraticCurveTo(w / 2, h / 2, w / 2, h / 2 + r);
  ctx.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  ctx.quadraticCurveTo(w / 2, h / 2, w / 2, h / 2 - r);
  ctx.fill();
  ctx.globalAlpha = 1;
}

/** Share of the foil that has been scratched away, from 0 to 1. */
function scratchedShare(canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D): number {
  const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
  let clear = 0;
  let total = 0;
  for (let i = 3; i < data.length; i += 4 * 12) {
    total++;
    if ((data[i] ?? 255) < 40) clear++;
  }
  return total === 0 ? 0 : clear / total;
}

export function ScratchCard({ value, label, actionLabel, valueSize }: Props) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const last = useRef<{ x: number; y: number } | null>(null);
  const moves = useRef(0);
  const [ready, setReady] = useState(false);
  const [revealed, setRevealed] = useState(false);

  // Size the foil to the card; a later resize keeps what was already scratched.
  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const fit = () => {
      const rect = wrap.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const width = Math.round(rect.width * ratio);
      const height = Math.round(rect.height * ratio);
      if (width === 0 || height === 0 || (canvas.width === width && canvas.height === height)) return;

      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;
      const painted = canvas.dataset["painted"] === "true";
      let previous: HTMLCanvasElement | null = null;
      if (painted) {
        previous = document.createElement("canvas");
        previous.width = canvas.width;
        previous.height = canvas.height;
        previous.getContext("2d")?.drawImage(canvas, 0, 0);
      }
      canvas.width = width;
      canvas.height = height;
      if (previous) {
        ctx.drawImage(previous, 0, 0, width, height);
      } else {
        paintFoil(canvas, ctx);
        canvas.dataset["painted"] = "true";
        setReady(true);
      }
    };

    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(wrap);
    return () => observer.disconnect();
  }, []);

  const checkProgress = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d", { willReadFrequently: true });
    if (!canvas || !ctx) return;
    if (scratchedShare(canvas, ctx) >= REVEAL_AT) setRevealed(true);
  }, []);

  const point = (event: PointerEvent<HTMLCanvasElement>) => {
    const canvas = event.currentTarget;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * canvas.width,
      y: ((event.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const scratch = (event: PointerEvent<HTMLCanvasElement>) => {
    const canvas = event.currentTarget;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const from = last.current;
    if (!ctx || !from) return;
    const to = point(event);
    ctx.globalCompositeOperation = "destination-out";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = canvas.width * 0.24;
    ctx.beginPath();
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(to.x + 0.01, to.y + 0.01);
    ctx.stroke();
    last.current = to;
    moves.current += 1;
    if (moves.current % 10 === 0) checkProgress();
  };

  const onPointerDown = (event: PointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    last.current = point(event);
    scratch(event);
  };

  const onPointerMove = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!last.current || revealed) return;
    scratch(event);
  };

  const onPointerEnd = () => {
    if (!last.current) return;
    last.current = null;
    checkProgress();
  };

  // Keyboard users cannot scratch, so Enter or Space uncovers the card.
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (revealed || (event.key !== "Enter" && event.key !== " ")) return;
    event.preventDefault();
    setRevealed(true);
  };

  return (
    <div className="flex min-w-0 flex-col items-center">
      <div
        ref={wrapRef}
        data-testid={`scratch-${label}`}
        data-revealed={revealed}
        role={revealed ? "group" : "button"}
        tabIndex={revealed ? -1 : 0}
        aria-label={revealed ? `${label}: ${value}` : `${label}: ${actionLabel}`}
        onKeyDown={onKeyDown}
        className="scratch-card relative aspect-[5/6] w-full overflow-hidden rounded-[2.2cqw] border border-gold/70 bg-paper-light outline-offset-2 focus-visible:outline-2 focus-visible:outline-burgundy"
      >
        <div
          aria-hidden={!revealed}
          className={`absolute inset-[1.6cqw] flex items-center justify-center rounded-[1.4cqw] border border-ink/25 transition-opacity duration-300 ${ready ? "opacity-100" : "opacity-0"} ${revealed ? "scratch-value-pop" : ""}`}
        >
          <span
            className="whitespace-nowrap font-headline font-semibold uppercase tracking-[0.02em] text-ink"
            style={{ fontSize: `${valueSize}cqw` }}
          >
            {value}
          </span>
        </div>
        <canvas
          ref={canvasRef}
          aria-hidden
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
          className={`absolute inset-0 h-full w-full cursor-grab touch-none select-none transition-opacity duration-700 ease-out active:cursor-grabbing ${revealed ? "pointer-events-none opacity-0" : "opacity-100"}`}
        />
        {revealed && (
          <span aria-hidden className="pointer-events-none absolute inset-0">
            <span className="scratch-sparkle left-[14%] top-[16%]">✦</span>
            <span className="scratch-sparkle right-[14%] top-[26%] [animation-delay:160ms]">✦</span>
            <span className="scratch-sparkle bottom-[14%] left-[26%] [animation-delay:300ms]">✦</span>
          </span>
        )}
      </div>
      <p className="mt-[2cqw] font-serif text-[length:clamp(8px,2.1cqw,10.5px)] font-medium uppercase tracking-[0.3em] text-ink-soft [margin-right:-0.3em]">
        {label}
      </p>
    </div>
  );
}
