import { Reveal, SectionHeading, Stars } from "@/components/motion/Reveal";
import { LEGACY } from "@/data/content";

export default function Legacy() {
  return (
    <section id="home-legacy" data-testid="section-legacy" className="relative py-20 md:py-28 bg-[#04070f] overflow-hidden">
      <Stars count={70} />
      <div className="max-w-7xl mx-auto px-5 md:px-8 relative">
        <SectionHeading index="18" kicker={LEGACY.kicker} title={LEGACY.title} align="center" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4" data-testid="legacy-chapters">
          {LEGACY.chapters.map((c, i) => (
            <Reveal key={c.y} delay={0.06 * i}>
              <div className="h-full rounded-xl border border-white/8 bg-[#070c18]/80 p-5 card-lift">
                <p className="font-editorial text-[11px] tracking-[0.25em] text-gold">{c.y}</p>
                <p className="mt-2 font-display text-base font-bold text-white">{c.t}</p>
                <p className="mt-2 text-[12px] leading-relaxed text-slate-500">{c.d}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-16 relative rounded-2xl overflow-hidden border border-gold/20" style={{ aspectRatio: "2.35/1", minHeight: "16rem" }} data-testid="legacy-closing">
            <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 70% 100% at 50% 120%, rgba(124,58,237,0.35), transparent 65%), radial-gradient(ellipse 60% 90% at 50% -20%, rgba(245,158,11,0.22), transparent 60%), #05070f" }} />
            <div className="absolute inset-0 flex items-center justify-center px-6 md:px-16">
              <p className="font-display text-lg sm:text-2xl md:text-[2.1rem] font-bold text-center leading-relaxed text-gold-grad italic max-w-4xl">{LEGACY.closing}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
