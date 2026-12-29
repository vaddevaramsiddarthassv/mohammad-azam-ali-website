import { motion, useReducedMotion, useInView, animate } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const EASE = [0.22, 1, 0.36, 1];

export function Reveal({ children, delay = 0, y = 28, className = "", once = true }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduced ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.15 }}
      transition={reduced ? { duration: 0.15 } : { duration: 0.85, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

const fmt = (l) => {
  const m = /^_(.*)_$/.exec(l);
  return m ? `<em class="text-gold-grad not-italic font-display" style="font-style:italic">${m[1]}</em>` : l;
};

export function MaskedLines({ lines, className = "", lineClass = "", delay = 0, as: Tag = "div" }) {
  const reduced = useReducedMotion();
  return (
    <Tag className={className}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className={`block ${lineClass}`}
            initial={reduced ? { opacity: 0 } : { y: "112%" }}
            animate={{ opacity: 1, y: 0 }}
            transition={reduced ? { duration: 0.15, delay: delay + i * 0.02 } : { duration: 1.05, delay: delay + i * 0.13, ease: EASE }}
            dangerouslySetInnerHTML={{ __html: fmt(l) }}
          />
        </span>
      ))}
    </Tag>
  );
}

export function Counter({ value, decimals = 0, suffix = "", className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState("0");
  useEffect(() => {
    if (!inView) return undefined;
    if (reduced) {
      setDisplay(value.toFixed(decimals));
      return undefined;
    }
    const controls = animate(0, value, {
      duration: 2,
      ease: EASE,
      onUpdate: (v) => setDisplay(v.toFixed(decimals)),
    });
    return () => controls.stop();
  }, [inView, value, decimals, reduced]);
  return (
    <span ref={ref} className={className}>
      {display}
      {suffix}
    </span>
  );
}

export function SectionHeading({ kicker, title, sub, align = "left", light = false }) {
  return (
    <div className={`mb-12 md:mb-16 ${align === "center" ? "text-center" : ""}`}>
      <Reveal>
        <p className="eyebrow mb-4">{kicker}</p>
      </Reveal>
      <MaskedLines
        lines={title}
        className={`font-display font-bold leading-[1.08] text-2xl sm:text-3xl lg:text-[2.9rem] ${light ? "text-void" : "text-white"}`}
        lineClass="inline-block"
      />
      {sub ? (
        <Reveal delay={0.2}>
          <p className={`mt-5 max-w-2xl text-sm sm:text-base leading-relaxed ${align === "center" ? "mx-auto" : ""} ${light ? "text-slate-700" : "text-slate-400"}`}>{sub}</p>
        </Reveal>
      ) : null}
    </div>
  );
}

export function Stars({ count = 60 }) {
  const stars = useRef(
    Array.from({ length: count }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 2 + 1,
      dur: 2.5 + Math.random() * 4,
      delay: Math.random() * 5,
    }))
  ).current;
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {stars.map((s) => (
        <span
          key={s.id}
          className="star"
          style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size, animationDuration: `${s.dur}s`, animationDelay: `${s.delay}s` }}
        />
      ))}
    </div>
  );
}

export const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (window.__lenis) window.__lenis.scrollTo(el, { offset: -70 });
  else el.scrollIntoView({ behavior: "smooth" });
};
