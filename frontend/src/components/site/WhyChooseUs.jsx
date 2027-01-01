import { motion } from "framer-motion";
import { Icon, Overline, Reveal, Counter } from "@/components/site/primitives";
import { WHY_ICONS } from "@/i18n/translations";
import { useT } from "@/i18n/LanguageContext";
import { viewport } from "@/lib/motion";

export default function WhyChooseUs() {
  const t = useT();
  return (
    <section className="relative bg-white py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal className="mb-8 sm:mb-14 max-w-2xl">
          <Overline>{t.why.overline}</Overline>
          <h2 className="mt-4 font-display text-3xl font-light tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            {t.why.titleBefore}<span className="text-gradient-blue font-medium">{t.why.titleAccent}</span>
          </h2>
        </Reveal>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {t.why.cards.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewport}
              transition={{ duration: 0.6, delay: Math.min(i, 3) * 0.06, ease: [0.16, 1, 0.3, 1] }}
              data-testid={`why-card-${i}`}
              className="group relative overflow-hidden rounded-3xl glass p-4 sm:p-8 transition-all hover:-translate-y-2 hover:glow-blue"
            >
              <div className="mb-4 flex h-11 w-11 sm:mb-8 sm:h-14 sm:w-14 items-center justify-center rounded-2xl bg-electric/10 text-electric transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                <Icon name={WHY_ICONS[i]} className="h-6 w-6 sm:h-7 sm:w-7" />
              </div>
              <div className="font-display text-3xl font-light tracking-tight text-slate-900 sm:text-4xl">
                <Counter value={c.value} suffix={c.suffix} />
              </div>
              <div className="mt-1 text-xs uppercase tracking-wider text-slate-500">{c.metric}</div>
              <h3 className="mt-3 font-display text-base sm:mt-5 sm:text-lg font-medium tracking-tight text-slate-900">{c.title}</h3>
              <div className="mt-4 h-px w-full bg-slate-200">
                <div className="h-full w-0 bg-electric transition-all duration-700 group-hover:w-full" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
