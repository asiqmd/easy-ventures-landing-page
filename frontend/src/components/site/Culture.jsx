import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Overline, Reveal } from "@/components/site/primitives";
import { CULTURE_TILES } from "@/i18n/translations";
import { useT } from "@/i18n/LanguageContext";
import { viewport } from "@/lib/motion";

export default function Culture() {
  const [active, setActive] = useState(null);
  const t = useT();

  return (
    <section id="culture" className="relative bg-white py-16 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="mb-8 sm:mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <Overline>{t.culture.overline}</Overline>
            <h2 className="mt-4 max-w-xl font-display text-3xl font-light leading-tight tracking-tight text-slate-900 sm:text-5xl">
              {t.culture.titleBefore}<span className="text-gradient-blue font-medium">{t.culture.titleAccent}</span>
            </h2>
          </Reveal>
        </div>

        <div className="grid auto-rows-[150px] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[190px] sm:gap-4 md:auto-rows-[220px] md:grid-cols-4">
          {CULTURE_TILES.map((img, i) => (
            <motion.button
              key={img.src}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={viewport}
              transition={{ duration: 0.5, delay: Math.min(i, 3) * 0.06 }}
              onClick={() => setActive(img.src)}
              data-testid={`culture-tile-${i}`}
              data-cursor="hover"
              className={`group relative overflow-hidden rounded-2xl border border-slate-200 ${img.span}`}
            >
              <img
                src={img.src.replace(".jpg", "-900.webp")}
                alt={t.culture.alts[i] || ""}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                style={{ objectPosition: img.position || "center" }}
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/10 to-transparent transition-opacity lg:opacity-0 lg:group-hover:opacity-100" />
              <span className="absolute bottom-3 left-3 right-3 text-left text-xs font-medium leading-snug text-white transition-opacity duration-300 sm:text-sm lg:bottom-4 lg:left-4 lg:opacity-0 lg:group-hover:opacity-100">
                {t.culture.alts[i]}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            data-testid="culture-lightbox"
            className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/90 p-6 backdrop-blur-md"
          >
            <button
              className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center rounded-full bg-white text-slate-900 shadow-lg"
              data-testid="culture-lightbox-close"
            >
              <X className="h-5 w-5" />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              src={active}
              alt=""
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] max-w-5xl rounded-2xl border border-white/15 object-contain shadow-2xl"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
