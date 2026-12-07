import { wedding } from "@/config/wedding";

/** Circular couple monogram built from the first letters of both names. */
export function Monogram({ className = "" }: { className?: string }) {
  const a = wedding.bride.firstName.charAt(0);
  const b = wedding.groom.firstName.charAt(0);
  return (
    <svg
      viewBox="0 0 100 100"
      role="img"
      aria-label={`${a} & ${b}`}
      className={`text-ink ${className}`}
    >
      <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" strokeWidth="1" />
      <circle cx="50" cy="50" r="43" fill="none" stroke="currentColor" strokeWidth="0.5" />
      <text
        x="50"
        y="50"
        textAnchor="middle"
        dominantBaseline="central"
        fill="currentColor"
        className="font-invite"
        fontSize="34"
        fontWeight="500"
      >
        <tspan>{a}</tspan>
        <tspan fontSize="18" fontStyle="italic" dx="3" dy="1" className="fill-burgundy">
          &amp;
        </tspan>
        <tspan dx="3" dy="-1">
          {b}
        </tspan>
      </text>
    </svg>
  );
}
