import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLenis } from "lenis/react";
import { Menu, X, PhoneCall } from "lucide-react";
import { useT } from "@/i18n/LanguageContext";
import LangSwitch from "@/components/site/LangSwitch";

const Logo = ({ onClick }) => (
  <button onClick={onClick} data-testid="nav-logo" className="group flex items-center" data-cursor="hover" aria-label="Easy Ventures">
    <img
      src="/easy-ventures-logo.png"
      alt="Easy Ventures"
      className="h-8 w-auto transition-transform duration-300 group-hover:scale-[1.03] sm:h-10"
      draggable="false"
    />
  </button>
);

export default function Navbar() {
  const t = useT();
  const lenis = useLenis();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Keep the page still behind the open mobile menu
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (href) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el && lenis) lenis.scrollTo(el, { offset: -20, duration: 1.4 });
    else if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 px-3 sm:px-6 lg:px-10"
      >
        <div
          className={`mx-auto mt-3 flex max-w-7xl items-center justify-between rounded-full px-3.5 py-2.5 transition-all duration-500 sm:px-5 sm:py-3 ${
            scrolled ? "glass-strong" : "border border-transparent bg-white/70 backdrop-blur-md"
          }`}
        >
          <Logo onClick={() => go("#hero")} />
          <nav className="hidden items-center gap-7 lg:flex">
            {t.nav.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                data-testid={`nav-link-${l.href.replace("#", "")}`}
                data-cursor="hover"
                className="group relative text-sm text-slate-600 transition-colors hover:text-slate-900"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-electric transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>
          <div className="flex items-center gap-2 sm:gap-3">
            <LangSwitch className="hidden sm:inline-flex" />
            <a
              href="tel:+8801898923559"
              data-testid="nav-contact-btn"
              data-cursor="hover"
              aria-label={`${t.common.contact}: 01898-923559`}
              className="flex h-11 w-11 items-center justify-center gap-1.5 rounded-full bg-electric text-sm font-medium text-white transition-all hover:bg-[#0052cc] hover:glow-blue sm:w-auto sm:px-5"
            >
              <PhoneCall className="h-4 w-4" strokeWidth={2} /> <span className="hidden sm:inline">{t.common.contact}</span>
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              data-testid="nav-mobile-toggle"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-900 lg:hidden"
              aria-label="Menu"
              aria-expanded={open}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-white lg:hidden"
          >
            <nav className="flex min-h-full flex-col items-start justify-center gap-1 px-6 pb-8 pt-24 sm:px-10">
              {t.nav.map((l, i) => (
                <motion.button
                  key={l.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: 0.03 * i }}
                  onClick={() => go(l.href)}
                  data-testid={`mobile-link-${l.href.replace("#", "")}`}
                  className="flex min-h-12 w-full items-center text-left font-display text-2xl font-light tracking-tight text-slate-900 sm:text-3xl"
                >
                  {l.label}
                </motion.button>
              ))}
              <a
                href="tel:+8801898923559"
                aria-label={`${t.common.contact}: 01898-923559`}
                className="mt-4 flex min-h-12 items-center gap-3 rounded-full bg-electric px-6 py-3 text-base font-medium text-white"
              >
                <PhoneCall className="h-5 w-5" strokeWidth={2} /> {t.common.contact}
              </a>
              <div className="mt-6"><LangSwitch /></div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
