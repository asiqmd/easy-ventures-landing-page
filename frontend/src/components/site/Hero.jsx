import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLenis } from "lenis/react";
import { ArrowRight } from "lucide-react";
import { IMAGES } from "@/data/content";
import { Counter } from "@/components/site/primitives";
import { useT } from "@/i18n/LanguageContext";
import { useMediaQuery } from "@/hooks/use-media-query";

const Particles = () => {
  const dots = Array.from({ length: 20 });
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {dots.map((_, i) => {
        const size = 2 + (i % 3);
        const left = (i * 41) % 100;
        const top = (i * 57) % 100;
        const dur = 6 + (i % 7);
        return (
          <motion.span
            key={i}
            className="absolute rounded-full bg-electric/40"
            style={{ width: size, height: size, left: `${left}%`, top: `${top}%` }}
            animate={{ y: [0, -28, 0], opacity: [0.1, 0.6, 0.1] }}
            transition={{ duration: dur, repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }}
          />
        );
      })}
    </div>
  );
};

export default function Hero() {
  const ref = useRef(null);
  const lenis = useLenis();
  const t = useT();
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.15]);

  const go = (href) => {
    const el = document.querySelector(href);
    if (el && lenis) lenis.scrollTo(el, { offset: -20, duration: 1.4 });
  };

  return (
    <section id="hero" ref={ref} className="relative w-full overflow-hidden bg-white pt-24 sm:pt-28">
      <div className="absolute inset-0 grid-lines opacity-60" />
      <div className="pointer-events-none absolute -top-24 right-0 h-[32rem] w-[32rem] rounded-full bg-electric/10 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-safety/10 blur-[120px]" />
      {isDesktop && <Particles />}

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-8 px-4 pb-8 sm:gap-10 sm:px-6 sm:pb-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-10 lg:pb-10">
        {/* Left: copy */}
        <div>
          <div className="mb-4 flex items-center gap-3 lg:mb-5">
            <span className="h-px w-10 bg-electric" />
            <span className="text-xs uppercase tracking-[0.3em] text-slate-500">{t.hero.overline}</span>
          </div>

          <h1 className="hero-title font-display font-light tracking-tight text-slate-900">
            {t.hero.headline.map((line, i) => (
              <span key={i} className="hero-rise text-balance block" style={{ animationDelay: `${i * 70}ms` }}>
                {i === t.hero.headline.length - 1 ? (
                  <span className="text-gradient-blue font-medium">{line}</span>
                ) : (
                  line
                )}
              </span>
            ))}
          </h1>

          <p className="mt-6 max-w-lg text-base text-slate-600 sm:text-lg">
            {t.hero.sub}
          </p>

          <div className="mt-6 flex flex-row flex-wrap items-center gap-3 sm:mt-7 sm:gap-4">
            <button
              onClick={() => go("#brands")}
              data-testid="hero-explore-btn"
              data-cursor="hover"
              className="group flex min-h-12 flex-auto items-center justify-center gap-2 rounded-full bg-electric px-5 text-sm font-medium text-white transition-all hover:bg-[#0052cc] hover:glow-blue sm:flex-none sm:px-7"
            >
              {t.hero.ctaExplore}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={2} />
            </button>
            <button
              onClick={() => go("#contact")}
              data-testid="hero-contact-btn"
              data-cursor="hover"
              className="min-h-12 flex-auto rounded-full border border-slate-300 px-5 text-sm font-medium text-slate-900 transition-all hover:border-slate-900 hover:bg-slate-50 sm:flex-none sm:px-7"
            >
              {t.hero.ctaContact}
            </button>
          </div>
        </div>

        {/* Right: framed parallax image */}
        <motion.div
          className="relative"
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-slate-200 shadow-[0_40px_80px_-40px_rgba(10,37,64,0.35)] sm:aspect-[16/10] lg:aspect-auto lg:h-[clamp(20rem,calc(100svh-10.5rem),38rem)]">
            <motion.img
              style={isDesktop ? { y: imgY, scale: imgScale } : undefined}
              src={IMAGES.heroParallax}
              srcSet={`${IMAGES.heroParallaxSmall} 720w, ${IMAGES.heroParallax} 1122w`}
              sizes="(min-width: 1024px) 45vw, 100vw"
              fetchPriority="high"
              alt={t.hero.truckAlt}
              className="h-full w-full object-cover object-[50%_65%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent" />
            <motion.div
              className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-3 rounded-2xl bg-white/95 px-4 py-3 sm:bottom-5 sm:left-5 sm:right-5 sm:gap-4 sm:px-5 sm:py-4"
            >
              <div>
                <div className="text-xs uppercase tracking-wider text-slate-500">{t.common.liveNetwork}</div>
                <div className="font-display text-base leading-snug text-slate-900 sm:text-lg">{t.common.citiesConnectedShort}</div>
              </div>
              <span className="flex shrink-0 items-center gap-2 whitespace-nowrap text-xs font-medium text-emerald-700">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" /> {t.common.online}
              </span>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Metrics */}
      <motion.div
        className="relative z-10 mx-auto max-w-7xl px-4 pb-12 sm:px-6 sm:pb-16 lg:px-10"
      >
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
          {t.hero.metrics.map((m) => (
            <div key={m.label} className="rounded-2xl glass px-4 py-5 sm:px-5 sm:py-6" data-testid={`hero-metric-${m.label}`}>
              <div className="font-display text-2xl font-light tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
                <Counter value={m.value} suffix={m.suffix} />
              </div>
              <div className="mt-2 text-xs uppercase tracking-wider text-slate-500">{m.label}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
