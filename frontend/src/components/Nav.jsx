import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { LOGO } from "@/data/content";

const LINKS = [
  { label: "Home", to: "home-hero", type: "anchor" },
  { label: "About MAA", to: "home-about", type: "anchor" },
  { label: "Academic Life", to: "home-academic", type: "anchor" },
  { label: "Social Service", to: "home-social", type: "anchor" },
  { label: "Gallery", to: "/gallery", type: "route" },
  { label: "Media", to: "/media", type: "route" },
  { label: "Contact", to: "home-contact", type: "anchor" },
];

const slug = (s) => s.toLowerCase().replace(/\s+/g, "-");

const scrollTo = (id) => {
  if (id === "home-hero") {
    if (window.__lenis) window.__lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -70 });
  else el.scrollIntoView({ behavior: "smooth" });
};

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const go = (l) => {
    setOpen(false);
    if (l.type === "route") {
      navigate(l.to);
      return;
    }
    if (pathname !== "/") {
      navigate("/");
      setTimeout(() => scrollTo(l.to), 400);
      return;
    }
    scrollTo(l.to);
  };

  const active = (l) => (l.type === "route" ? pathname.startsWith(l.to) : false);

  return (
    <>
      <motion.div data-testid="scroll-progress" className="fixed top-0 left-0 right-0 h-[2px] z-[60] origin-left bg-gradient-to-r from-gold via-amber-300 to-electric" style={{ scaleX: progress }} />
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled || open ? "bg-[#070d1c]/90 backdrop-blur-2xl border-b border-white/10" : "bg-transparent border-b border-transparent"}`}>
        <div className="max-w-7xl mx-auto px-5 md:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4">
          <button data-testid="nav-brand" onClick={() => go(LINKS[0])} className="flex items-center gap-3 group shrink-0">
            <img src={LOGO} alt="MAA – Mohammad Azam Ali logo" className="w-10 h-10 md:w-11 md:h-11 rounded-full ring-1 ring-gold/50 group-hover:scale-105 transition-transform duration-500" />
            <span className="text-left leading-tight">
              <span className="block font-display font-bold tracking-[0.12em] text-[13px] text-white">MAA · MOHAMMAD AZAM ALI</span>
              <span className="block font-editorial text-[8.5px] tracking-[0.28em] text-gold">EDUCATE | EMPOWER | INSPIRE</span>
            </span>
          </button>

          <nav className="hidden xl:flex items-center gap-6">
            {LINKS.map((l) => (
              <button
                key={l.label}
                data-testid={`nav-link-${slug(l.label)}`}
                onClick={() => go(l)}
                className={`relative text-[11px] font-editorial tracking-[0.18em] uppercase transition-colors duration-300 after:absolute after:left-0 after:-bottom-1.5 after:h-px after:bg-gold after:transition-all after:duration-300 hover:after:w-full ${active(l) ? "text-gold after:w-full" : "text-slate-300 hover:text-gold after:w-0"}`}
              >
                {l.label}
              </button>
            ))}
          </nav>

          <button data-testid="nav-mobile-toggle" aria-label="Open navigation" className="xl:hidden text-white p-2" onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div data-testid="nav-mobile-menu" className="fixed inset-0 z-40 bg-[#050914] pt-24 px-8 overflow-y-auto" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="flex flex-col gap-1">
              {LINKS.map((l, i) => (
                <motion.button
                  key={l.label}
                  data-testid={`nav-mobile-link-${slug(l.label)}`}
                  initial={{ opacity: 0, x: -18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 + i * 0.05 }}
                  onClick={() => go(l)}
                  className="text-left font-display text-2xl font-bold text-white py-3 border-b border-white/5 flex items-center justify-between hover:text-gold transition-colors"
                >
                  {l.label}
                  <ArrowUpRight className="text-gold" size={18} />
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
