import { wedding } from "@/config/wedding";

import { useLanguage } from "./language";
import { Monogram } from "./Monogram";

export function Closing() {
  const { s } = useLanguage();
  return (
    <footer className="flex flex-col items-center text-center font-invite text-ink">
      <Monogram className="h-[20cqw] w-[20cqw]" />
      <p className="mt-[7cqw] text-[length:6.4cqw] font-medium leading-tight">{wedding.bride.fullName}</p>
      <p className="my-[1cqw] text-[length:4cqw] italic text-burgundy">&amp;</p>
      <p className="text-[length:6.4cqw] font-medium leading-tight">{wedding.groom.fullName}</p>
      <div className="mt-[8cqw] h-px w-[18cqw] bg-ink/50" />
      <p className="mt-[4cqw] font-serif text-[length:clamp(8px,2.1cqw,10.5px)] uppercase tracking-[0.3em] text-ink-soft [margin-right:-0.3em]">
        {s.madeWithLove}
      </p>
    </footer>
  );
}
