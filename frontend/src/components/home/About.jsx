import { Youtube, Linkedin, Facebook, Instagram, Twitter, Mail, Globe } from "lucide-react";
import { motion } from "framer-motion";
import { Reveal, SectionHeading, Counter } from "@/components/motion/Reveal";
import { STATS, ABOUT, CONTACT } from "@/data/content";

export function StatsBand() {
  return (
    <section data-testid="section-stats" className="relative border-y border-white/5 bg-[#060b18]">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-12 md:py-16 grid grid-cols-2 lg:grid-cols-4 gap-8">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.1} className="text-center lg:text-left">
            <p className="font-display text-4xl md:text-5xl font-black text-gold-grad">
              <Counter value={s.value} suffix={s.suffix} />
            </p>
            <p className="mt-2 text-sm font-semibold text-white">{s.label}</p>
            <p className="mt-1 text-xs text-slate-400">{s.sub}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export const SOCIALS = [
  { id: "youtube", label: "YouTube", icon: Youtube, href: CONTACT.youtube },
  { id: "linkedin", label: "LinkedIn", icon: Linkedin, href: CONTACT.linkedin },
  { id: "instagram", label: "Instagram", icon: Instagram, href: CONTACT.instagram },
  { id: "facebook", label: "Facebook", icon: Facebook, href: CONTACT.facebook },
  { id: "x", label: "X (Twitter)", icon: Twitter, href: CONTACT.x },
  { id: "website", label: "Official website", icon: Globe, href: CONTACT.website },
  { id: "email", label: "Email", icon: Mail, href: `mailto:${CONTACT.email}` },
];

export function SocialIcons({ prefix = "about" }) {
  return (
    <div className="flex flex-wrap gap-3" data-testid={`${prefix}-social-icons`}>
      {SOCIALS.map((s, i) => (
        <motion.a
          key={s.id}
          data-testid={`${prefix}-social-${s.id}`}
          href={s.href}
          target={s.href.startsWith("http") ? "_blank" : undefined}
          rel="noopener noreferrer"
          aria-label={s.label}
          title={s.label}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ delay: 0.05 * i }}
          whileHover={{ y: -4, scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="w-11 h-11 rounded-full border border-gold/35 bg-gold/5 text-gold flex items-center justify-center hover:bg-gold hover:text-void hover:shadow-[0_0_24px_rgba(245,158,11,0.45)] transition-colors"
        >
          <s.icon size={18} />
        </motion.a>
      ))}
    </div>
  );
}

export default function About() {
  return (
    <section id="home-about" data-testid="section-about" className="relative py-20 md:py-24 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60rem] h-[24rem] rounded-full opacity-[0.07] blur-3xl pointer-events-none" style={{ background: "radial-gradient(ellipse, #7c3aed, transparent 65%)" }} />
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading kicker={ABOUT.kicker} title={ABOUT.title} />
        <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16 items-start">
          <Reveal>
            <div className="relative group" data-testid="about-portrait">
              <div className="absolute -inset-2 bg-gradient-to-br from-royalpurple/40 to-gold/30 blur-lg rounded-2xl opacity-70 group-hover:opacity-100 transition-opacity" />
              <img src={ABOUT.photo} alt="Mohammad Azam Ali" loading="lazy" className="relative block rounded-2xl w-full h-auto border border-white/10 shadow-2xl" />
            </div>
          </Reveal>
          <div data-testid="about-bio">
            <Reveal>
              <p className="text-base sm:text-lg leading-relaxed text-slate-200">{ABOUT.lead}</p>
            </Reveal>
            {ABOUT.paragraphs.slice(1).map((t) => (
              <p key={t} className="mt-4 text-sm leading-relaxed text-slate-400">{t}</p>
            ))}
            <div className="mt-7 grid sm:grid-cols-2 gap-3">
              {ABOUT.points.map((p, i) => (
                <Reveal key={p.k} delay={0.05 * i}>
                  <div className="h-full rounded-xl border border-white/8 bg-[#080d1a] p-4 card-lift" data-testid={`about-point-${i}`}>
                    <p className="font-editorial text-[10px] tracking-[0.25em] text-gold uppercase">{p.k}</p>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-slate-300">{p.v}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.2}>
              <blockquote className="mt-7 border-l-2 border-gold pl-5 py-1 text-base sm:text-lg font-display font-bold text-white italic">{ABOUT.quote}</blockquote>
            </Reveal>
            <Reveal delay={0.25}>
              <div className="mt-8">
                <p className="eyebrow mb-3">Connect</p>
                <SocialIcons prefix="about" />
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
