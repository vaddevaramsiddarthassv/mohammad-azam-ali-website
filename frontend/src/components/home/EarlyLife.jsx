import { Reveal, SectionHeading } from "@/components/motion/Reveal";
import { EARLY_LIFE } from "@/data/content";

export default function EarlyLife() {
  return (
    <section id="home-early" data-testid="section-early-life" className="relative py-20 md:py-28 bg-[#0a0d16] overflow-hidden">
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")" }} />
      <div className="max-w-7xl mx-auto px-5 md:px-8 relative">
        <SectionHeading index="03" kicker={EARLY_LIFE.kicker} title={EARLY_LIFE.title} />

        <Reveal>
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-950/20 px-4 py-2 mb-10">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            <p className="font-editorial text-[10px] tracking-[0.25em] text-amber-200/90 uppercase">{EARLY_LIFE.place}</p>
          </div>
        </Reveal>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16">
          <div className="space-y-6">
            {EARLY_LIFE.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.1 * i}>
                <p className="text-[15px] leading-relaxed text-slate-300">{p}</p>
              </Reveal>
            ))}
            <Reveal delay={0.25}>
              <div className="mt-2 rounded-xl border border-emerald-500/25 bg-emerald-950/20 px-5 py-4" data-testid="early-ssa-badge">
                <p className="font-editorial text-[10px] tracking-[0.3em] text-emerald-300 uppercase">Mother · Khalida Begum</p>
                <p className="text-sm text-slate-300 mt-1">When his father left the family, she carried the household alone — and kept the dream of education alive.</p>
              </div>
            </Reveal>
          </div>

          <div className="relative">
            <div className="absolute -left-3 top-2 bottom-2 w-px bg-gradient-to-b from-gold/60 via-gold/20 to-transparent" />
            <div className="space-y-7 pl-8">
              {EARLY_LIFE.milestones.map((m, i) => (
                <Reveal key={m.year} delay={0.08 * i}>
                  <div className="relative" data-testid={`early-milestone-${i}`}>
                    <span className="absolute -left-[41px] top-1.5 w-2.5 h-2.5 rounded-full bg-gold shadow-[0_0_12px_rgba(245,158,11,0.8)]" />
                    <p className="font-editorial text-[11px] tracking-[0.22em] text-gold uppercase">{m.year}</p>
                    <p className="mt-1 text-sm text-slate-300 leading-relaxed">{m.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        <Reveal delay={0.15}>
          <div className="mt-14 rounded-xl border border-amber-500/20 bg-gradient-to-r from-amber-950/30 via-[#120e06] to-amber-950/20 px-6 py-6 md:px-10 overflow-hidden relative">
            <p className="font-display font-black tracking-[0.14em] text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-gold to-amber-200 text-lg sm:text-2xl md:text-3xl uppercase text-center">{EARLY_LIFE.banner}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
