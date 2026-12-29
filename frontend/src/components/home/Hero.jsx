import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { scrollToId } from "@/components/motion/Reveal";

export default function Hero() {
  const reduced = useReducedMotion();
  return (
    <section id="home-hero" data-testid="section-hero" className="relative md:min-h-screen overflow-hidden grain flex flex-col items-center justify-center pt-24 pb-16 md:pt-20 md:pb-14 px-5">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-40 -left-40 w-[46rem] h-[46rem] rounded-full opacity-25 blur-3xl" style={{ background: "radial-gradient(circle, #7c3aed 0%, transparent 65%)" }} />
        <div className="absolute top-1/3 -right-52 w-[42rem] h-[42rem] rounded-full opacity-20 blur-3xl" style={{ background: "radial-gradient(circle, #f59e0b 0%, transparent 62%)" }} />
        <div className="absolute bottom-0 left-1/3 w-[36rem] h-[30rem] rounded-full opacity-15 blur-3xl" style={{ background: "radial-gradient(circle, #22d3ee 0%, transparent 65%)" }} />
      </div>

      <motion.div
        initial={reduced ? { opacity: 0 } : { opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        <div className="absolute -inset-2 rounded-2xl bg-gradient-to-br from-gold/50 via-transparent to-electric/40 blur-md opacity-60" aria-hidden="true" />
        <img
          src="/images/live/portrait.webp"
          alt="Mohammad Azam Ali"
          width="1092"
          height="1190"
          loading="eager"
          data-testid="hero-portrait"
          className="relative block rounded-2xl border border-gold/30 shadow-[0_30px_90px_rgba(0,0,0,0.75)] w-auto max-w-[88vw] h-auto max-h-[70vh]"
        />
      </motion.div>

      <div className="overflow-hidden mt-7">
        <motion.h1
          data-testid="hero-name"
          initial={reduced ? { opacity: 0 } : { y: "110%" }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="font-display font-black text-center tracking-[0.08em] text-2xl sm:text-4xl lg:text-5xl text-gold-grad"
        >
          Dr. Mohammad Azam Ali
        </motion.h1>
      </div>
      <div className="relative max-w-3xl text-center">
        <p data-testid="hero-roles" className="mt-3 font-editorial text-[10px] sm:text-xs leading-6 tracking-[0.2em] uppercase text-gold">Educator | Social Activist | Motivational Speaker | Founder, Chamak Foundation NGO</p>
        <p data-testid="hero-tagline" className="mt-3 text-sm sm:text-base italic leading-relaxed text-slate-300">“Empowering minds, inspiring young generations and creating positive change through education, leadership and social service.”</p>
      </div>

      <motion.button
        data-testid="hero-scroll-indicator"
        onClick={() => scrollToId("home-about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 text-slate-400 hover:text-gold transition-colors p-2"
        aria-label="Scroll to About MAA"
      >
        <motion.span className="block" animate={reduced ? {} : { y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}>
          <ChevronDown size={22} />
        </motion.span>
      </motion.button>
    </section>
  );
}
