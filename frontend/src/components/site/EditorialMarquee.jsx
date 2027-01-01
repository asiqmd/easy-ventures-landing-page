import Marquee from "react-fast-marquee";
import { useT } from "@/i18n/LanguageContext";

export default function EditorialMarquee() {
  const t = useT();
  return (
    <section className="relative border-y border-slate-200 bg-[#EDF1F7] py-5 sm:py-8" aria-hidden data-testid="editorial-marquee">
      <Marquee speed={40} gradient={false} autoFill>
        {t.marquee.map((w, i) => (
          <span key={i} className="mx-4 flex items-center gap-8 sm:mx-8">
            <span className="font-display text-3xl font-light tracking-tight text-slate-800/80 sm:text-7xl">
              {w}
            </span>
            <span className="h-2.5 w-2.5 rotate-45 bg-electric" />
          </span>
        ))}
      </Marquee>
    </section>
  );
}
