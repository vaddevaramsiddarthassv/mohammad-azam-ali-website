import { Link } from "react-router-dom";
import { Reveal, SectionHeading } from "@/components/motion/Reveal";
import { ACADEMIC, TEACHING } from "@/data/content";

const TIMELINE = [
  { d: "B.Ed.", i: "Manair College of Education", n: "Teacher education, the foundation of a teaching career.", cat: "Post Graduation" },
  { d: "M.A. in English", i: "Kakatiya University, Warangal", n: "Postgraduate study of English language and literature.", cat: "Post Graduation" },
  { d: "M.Ed.", i: "Master of Education", n: "Education, pedagogy and the science of teaching.", cat: null },
  { d: "Ph.D. in English", i: "Kakatiya University, Warangal", n: "Doctorate in English literature, as a first-generation scholar in his family.", cat: null },
];

export function Academic() {
  return (
    <section id="home-degrees" data-testid="section-academic" className="relative py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading kicker="QUALIFICATIONS" title={["The scholar", "_within._"]} sub="Qualifications in chronological order. Year details are shown only where your documents confirm them." />
        <div className="relative">
          <div className="hidden lg:block absolute left-0 right-0 top-[22px] h-px bg-gradient-to-r from-gold/60 via-electric/40 to-royalpurple/50" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TIMELINE.map((t, i) => (
              <Reveal key={t.d} delay={0.08 * i}>
                <div className="relative h-full" data-testid={`academic-degree-${i}`}>
                  <span className="hidden lg:flex relative z-10 w-11 h-11 rounded-full bg-void border border-gold/60 items-center justify-center font-editorial text-xs text-gold shadow-[0_0_18px_rgba(245,158,11,0.35)]">{String(i + 1).padStart(2, "0")}</span>
                  <div className="lg:mt-5 h-full rounded-2xl border border-white/8 bg-[#080d1a] p-6 card-lift">
                    <h4 className="font-display text-lg font-bold text-white">{t.d}</h4>
                    <p className="text-[11px] font-editorial tracking-[0.15em] text-gold uppercase mt-1">{t.i}</p>
                    <p className="text-[13px] text-slate-400 mt-3 leading-relaxed">{t.n}</p>
                    {t.cat && (
                      <Link data-testid={`academic-cert-link-${i}`} to={`/archive?cat=${encodeURIComponent(t.cat)}`} className="mt-4 inline-block font-editorial text-[10px] tracking-[0.2em] uppercase text-electric hover:text-gold transition-colors">
                        View certificates →
                      </Link>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={0.2}>
          <div className="mt-10 rounded-2xl border border-gold/25 bg-gradient-to-r from-[#120e04] via-[#0a0812] to-[#120e04] p-8 md:p-10 relative overflow-hidden" data-testid="academic-book">
            <div className="absolute inset-0 shimmer opacity-20 pointer-events-none" />
            <p className="eyebrow">Authored Book</p>
            <h3 className="mt-3 font-display text-2xl md:text-3xl font-bold text-gold-grad italic max-w-3xl">{ACADEMIC.research.book}</h3>
            <p className="mt-3 text-sm text-slate-400 max-w-2xl">{ACADEMIC.research.bookNote}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Teaching() {
  return (
    <section id="home-teaching" data-testid="section-teaching" className="relative py-20 md:py-24 bg-[#070c18] overflow-hidden">
      <div className="absolute -right-40 top-0 w-[36rem] h-[36rem] rounded-full opacity-10 blur-3xl pointer-events-none" style={{ background: "radial-gradient(circle, #22d3ee, transparent 65%)" }} />
      <div className="max-w-7xl mx-auto px-5 md:px-8 relative">
        <SectionHeading kicker={TEACHING.kicker} title={TEACHING.title} />
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-10 lg:gap-16 items-center">
          <Reveal>
            <p className="font-editorial text-[11px] tracking-[0.25em] text-electric uppercase">{TEACHING.role}</p>
            <p className="mt-2 text-sm text-slate-400">{TEACHING.place}</p>
            <p className="mt-6 text-[15px] leading-relaxed text-slate-300">{TEACHING.text}</p>
            <div className="mt-8" data-testid="teaching-impact">
              <p className="font-display text-5xl font-black text-royal-grad">10+</p>
              <p className="text-xs text-slate-400 mt-1">Years of undergraduate teaching</p>
            </div>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-4" data-testid="teaching-domains">
            {TEACHING.domains.map((d, i) => (
              <Reveal key={d} delay={0.06 * i}>
                <div className="group rounded-xl border border-white/8 bg-[#0a1122] p-5 card-lift flex items-center gap-4">
                  <span className="w-10 h-10 rounded-lg bg-gradient-to-br from-royal/30 to-electric/20 border border-electric/30 flex items-center justify-center font-display font-bold text-electric">{String(i + 1).padStart(2, "0")}</span>
                  <p className="text-sm font-semibold text-slate-200">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="mt-8 grid md:grid-cols-3 gap-4" data-testid="experience-roles">
          {[
            ["Assistant Professor of English", "Vaagdevi Engineering College, Warangal. Undergraduate teaching, student mentoring, communication and interview skills."],
            ["NSS Programme Officer", "Vaagdevi Engineering College, Warangal. Guides student volunteers in community service."],
            ["Founder President", "Chamak Foundation, Telangana. Leads education, mentoring and career-guidance work for underprivileged students."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-xl border border-white/8 bg-[#080d1a] p-5">
              <p className="font-display font-bold text-gold">{t}</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
