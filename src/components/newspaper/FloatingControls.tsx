import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { languages, wedding } from "@/config/wedding";

import { useLanguage } from "./language";

/** Language toggle and music button, pinned beside the paper's bottom-right corner. */
export function FloatingControls() {
  const { lang, s, setLang } = useLanguage();
  const audioRef = useRef<HTMLAudioElement>(null);
  const manualToggleRef = useRef(false);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    let cancelled = false;

    const cleanup = () => {
      window.removeEventListener("click", startOnGesture);
      window.removeEventListener("touchend", startOnGesture);
      window.removeEventListener("keydown", startOnGesture);
    };

    const startOnGesture = () => {
      if (cancelled || manualToggleRef.current || !audio.paused) {
        cleanup();
        return;
      }
      audio
        .play()
        .then(cleanup)
        .catch(() => {
          // Keep waiting for a valid user activation if this gesture didn't unlock audio.
        });
    };

    audio
      .play()
      .then(() => {
        if (manualToggleRef.current && !audio.paused) {
          audio.pause();
          setPlaying(false);
        }
      })
      .catch(() => {
        if (cancelled || manualToggleRef.current) return;
        setPlaying(false);
        window.addEventListener("click", startOnGesture, { passive: true });
        window.addEventListener("touchend", startOnGesture, { passive: true });
        window.addEventListener("keydown", startOnGesture, { passive: true });
      });

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    manualToggleRef.current = true;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().catch(() => setPlaying(false));
    }
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[max(1rem,env(safe-area-inset-bottom))] z-20 px-2">
      <div className="mx-auto flex w-full max-w-[500px] justify-end pr-3">
        <div className="pointer-events-auto flex flex-col items-center gap-2">
          <div
            role="group"
            aria-label={s.language}
            className="flex flex-col overflow-hidden rounded-full border border-ink/70 bg-paper-light shadow-float"
          >
            {languages.map((option) => (
              <button
                key={option.code}
                type="button"
                lang={option.code}
                aria-label={option.name}
                aria-pressed={lang === option.code}
                onClick={() => setLang(option.code)}
                className={`flex h-9 w-10 items-center justify-center font-serif text-[11px] font-semibold tracking-wider transition-colors duration-200 ${
                  lang === option.code ? "bg-espresso text-paper-light" : "text-ink hover:bg-ink/10"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={toggleMusic}
            aria-label={playing ? s.pauseMusic : s.playMusic}
            aria-pressed={playing}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-paper/30 bg-espresso text-paper-light shadow-float transition-transform duration-200 hover:scale-105 active:scale-95"
          >
            {playing ? (
              <Pause className="h-4 w-4" fill="currentColor" strokeWidth={0} />
            ) : (
              <Play className="h-4 w-4 translate-x-px" fill="currentColor" strokeWidth={0} />
            )}
          </button>
        </div>
      </div>
      <audio
        ref={audioRef}
        src={wedding.music.src}
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
    </div>
  );
}
