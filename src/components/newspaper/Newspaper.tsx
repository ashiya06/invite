import { Closing } from "./Closing";
import { Countdown } from "./Countdown";
import { FloatingControls } from "./FloatingControls";
import { FormalInvitation } from "./FormalInvitation";
import { FrontPage } from "./FrontPage";
import { LanguageProvider, useLanguage } from "./language";
import { Reveal } from "./Reveal";
import { ScratchDate } from "./ScratchDate";

function Paper() {
  const { fading } = useLanguage();
  return (
    <main className="min-h-screen overflow-x-clip bg-background px-2 py-2.5 sm:py-10">
      <article className="paper mx-auto w-full max-w-[500px]">
        <div
          className={`relative px-[5cqw] pb-[14cqw] pt-[4.5cqw] transition-opacity duration-200 ease-out ${fading ? "opacity-0" : "opacity-100"}`}
        >
          <FrontPage />
          <Reveal className="mt-[16cqw]">
            <ScratchDate />
          </Reveal>
          <Reveal className="mt-[16cqw]">
            <FormalInvitation />
          </Reveal>
          <Reveal className="mt-[16cqw]">
            <Countdown />
          </Reveal>
          <Reveal className="mt-[20cqw]">
            <Closing />
          </Reveal>
        </div>
      </article>
      <FloatingControls />
    </main>
  );
}

export function Newspaper() {
  return (
    <LanguageProvider>
      <Paper />
    </LanguageProvider>
  );
}
