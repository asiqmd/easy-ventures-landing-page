import { motion } from "framer-motion";
import { IMAGES } from "@/data/content";
import { Icon, Overline, Reveal } from "@/components/site/primitives";
import { TRANSPORT_FEATURE_ICONS } from "@/i18n/translations";
import { useT } from "@/i18n/LanguageContext";
import { viewport } from "@/lib/motion";

export default function Transportation() {
  const t = useT();
  return (
    <section id="transportation" className="relative overflow-hidden bg-[#EDF1F7] py-16 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-electric/10 blur-[120px]" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <Reveal className="mb-8 sm:mb-14 max-w-3xl">
          <Overline>{t.transport.overline}</Overline>
          <h2 className="mt-4 font-display text-3xl font-light leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            {t.transport.titleBefore}<span className="text-gradient-blue font-medium">{t.transport.titleAccent}</span>
          </h2>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
          {/* Sticky visual */}
          <div className="lg:sticky lg:top-28">
            <div className="relative h-64 overflow-hidden rounded-3xl border border-slate-200 shadow-[0_30px_60px_-30px_rgba(10,37,64,0.3)] sm:h-96 lg:h-[720px]">
              <img src={IMAGES.truck} alt="" loading="lazy" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 rounded-2xl bg-white/95 px-4 py-3 sm:bottom-6 sm:left-6 sm:right-6 sm:px-5 sm:py-4">
                <div>
                  <div className="text-xs uppercase tracking-wider text-slate-500">{t.common.liveNetwork}</div>
                  <div className="font-display text-base leading-snug text-slate-900 sm:text-lg">{t.common.citiesConnectedShort}</div>
                </div>
                <span className="flex shrink-0 items-center gap-2 whitespace-nowrap text-xs font-medium text-emerald-700">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" /> {t.common.online}
                </span>
              </div>
            </div>
          </div>

          {/* Feature cards */}
          <div className="space-y-3 sm:space-y-4">
            {t.transport.features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewport}
                transition={{ duration: 0.6, delay: Math.min(i, 3) * 0.06, ease: [0.16, 1, 0.3, 1] }}
                data-testid={`transport-feature-${i}`}
                className="group flex items-start gap-4 rounded-2xl glass p-5 sm:gap-5 sm:p-6 transition-all hover:-translate-y-1 hover:border-electric/40"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-electric/10 text-electric transition-transform group-hover:scale-110">
                  <Icon name={TRANSPORT_FEATURE_ICONS[i]} className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-medium tracking-tight text-slate-900">{f.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{f.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
