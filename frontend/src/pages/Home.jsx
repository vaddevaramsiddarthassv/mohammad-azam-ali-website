import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import Marquee from "react-fast-marquee";
import Hero from "@/components/home/Hero";
import About, { StatsBand } from "@/components/home/About";
import EarlyLife from "@/components/home/EarlyLife";
import EducationPath from "@/components/home/EducationPath";
import NssTimeline from "@/components/home/NssTimeline";
import Awards from "@/components/home/Awards";
import { Academic, Teaching } from "@/components/home/Academic";
import SocialService from "@/components/home/SocialService";
import Sessions from "@/components/home/Sessions";
import Overview from "@/components/home/Overview";
import Certificates from "@/components/home/Certificates";
import Chamak from "@/components/home/Chamak";
import Legacy from "@/components/home/Legacy";
import Contact from "@/components/home/Contact";
import { LOGO } from "@/data/content";

const MARQUEE_ITEMS = ["EDUCATE | EMPOWER | INSPIRE", "INDIRA GANDHI NSS NATIONAL AWARD · 2012–13", "NATIONAL YOUTH AWARD · 2017–18", "NSS PROGRAMME OFFICER", "FROM SOCIAL SERVICE TO SOCIAL TRANSFORMATION"];

function MarqueeBand() {
  return (
    <div id="home-marquee" data-testid="marquee-band" className="border-y border-white/5 bg-[#04070f] py-5 overflow-hidden">
      <Marquee speed={35} gradient={false} pauseOnHover>
        <div className="flex items-center gap-10 pr-10">
          {MARQUEE_ITEMS.map((m, i) => (
            <span key={i} className="flex items-center gap-10">
              <span className={`whitespace-nowrap ${i % 2 === 0 ? "font-display text-lg md:text-xl font-bold tracking-[0.18em] text-white/80" : "font-editorial text-xs md:text-sm tracking-[0.3em] text-gold uppercase"}`}>{m}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-gold/70" />
            </span>
          ))}
        </div>
      </Marquee>
    </div>
  );
}

function BackToTop() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 900);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.button
          data-testid="back-to-top"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          onClick={() => (window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" }))}
          className="fixed bottom-6 right-6 z-40 p-3.5 rounded-full bg-gold text-void shadow-[0_10px_30px_rgba(245,158,11,0.4)] hover:bg-amber-300 transition-colors"
          aria-label="Back to top"
        >
          <ArrowUp size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

function Loader() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1400);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {!done && (
        <motion.div data-testid="page-loader" className="fixed inset-0 z-[100] bg-[#050914] flex flex-col items-center justify-center" exit={{ opacity: 0, transition: { duration: 0.6 } }}>
          <motion.img src={LOGO} alt="MAA logo" className="w-24 h-24 rounded-full" initial={{ scale: 0.7, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }} />
          <motion.p className="mt-5 font-editorial text-[10px] tracking-[0.45em] text-gold uppercase" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 0.6 }}>
            Educate | Empower | Inspire
          </motion.p>
          <div className="mt-6 w-40 h-px bg-white/10 overflow-hidden">
            <motion.div className="h-full bg-gold" initial={{ x: "-100%" }} animate={{ x: "0%" }} transition={{ duration: 1.1, ease: "easeInOut" }} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function Home() {
  return (
    <main className="bg-void">
      <Loader />
      <Hero />
      <Overview />
      <MarqueeBand />
      <StatsBand />
      <About />
      <div id="home-academic" data-testid="academic-life">
        <EarlyLife />
        <EducationPath />
        <Academic />
      </div>
      <Teaching />
      <Awards />
      <NssTimeline />
      <Certificates />
      <Chamak />
      <div id="home-social" data-testid="social-service">
        <SocialService />
        <Sessions />
      </div>
      <Legacy />
      <Contact />
      <BackToTop />
    </main>
  );
}
