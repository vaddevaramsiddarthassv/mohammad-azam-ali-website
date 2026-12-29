import { Link } from "react-router-dom";
import { Reveal, SectionHeading, Counter } from "@/components/motion/Reveal";
import { EDUCATION_ERAS } from "@/data/content";

const ACCENTS = {
  emerald: { chip: "bg-emerald-950/30 border-emerald-500/30 text-emerald-300", num: "text-emerald-300" },
  silver: { chip: "bg-slate-800/40 border-slate-400/30 text-slate-200", num: "text-slate-200" },
  gold: { chip: "bg-amber-950/30 border-gold/40 text-gold", num: "text-gold" },
  violet: { chip: "bg-violet-950/30 border-violet-500/30 text-violet-300", num: "text-violet-300" },
};

function EraBlock({ era, flip }) {
  const a = ACCENTS[era.accent] || ACCENTS.gold;
  return (
    <Reveal>
      <div className={`grid lg:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-14 items-center ${flip ? "lg:[&>*:first-child]:order-2" : ""}`}>
        <div className="relative">
          <p className={`font-editorial text-6xl md:text-7xl font-bold opacity-25 ${a.num}`}>{era.num}</p>
          <p className="font-editorial text-[11px] tracking-[0.3em] text-slate-400 uppercase mt-2">{era.years}</p>
          <h3 className="font-display text-2xl md:text-3xl font-bold text-white mt-2">{era.title}</h3>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">{era.story}</p>
          <Link
            data-testid={`era-archive-link-${era.id}`}
            to={`/archive?cat=${encodeURIComponent(era.archiveCat)}`}
            className="mt-5 inline-flex items-center gap-2 font-editorial text-[10px] tracking-[0.25em] uppercase text-gold hover:text-amber-300 transition-colors"
          >
            View these records in the archive →
          </Link>
        </div>

        <div className="relative rounded-2xl border border-white/8 bg-[#080d1a] p-6 md:p-8 card-lift">
          <ul className="space-y-3.5">
            {era.highlights.map((h, i) => (
              <li key={i} className="flex gap-3 text-sm text-slate-300 leading-relaxed">
                <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-current ${a.num}`} />
                {h}
              </li>
            ))}
          </ul>
          {era.id === "intermediate" && (
            <div className="mt-6 pt-6 border-t border-white/10 flex items-center gap-6" data-testid="inter-medal">
              <div className={`font-display text-5xl font-black ${a.num}`}>
                <Counter value={7} suffix="+" />
              </div>
              <div>
                <p className="font-display text-lg font-bold text-white">DOCUMENTED NSS ACTIVITIES</p>
                <p className="text-xs text-slate-400">Camps, festivals and campaigns recorded in 2006–08</p>
              </div>
            </div>
          )}
          {era.id === "undergraduate" && (
            <div className="mt-6 pt-6 border-t border-white/10 flex items-center gap-5" data-testid="ug-medals">
              <div className="relative w-14 h-14 shrink-0 rounded-full bg-gradient-to-br from-amber-200 to-amber-600 shadow-[0_0_24px_rgba(245,158,11,0.45)] overflow-hidden"><div className="absolute inset-0 shimmer" /></div>
              <div>
                <p className="font-display text-lg font-bold text-white">BEST VOLUNTEER</p>
                <p className="text-xs text-slate-400">First Best Volunteer recognition · S.R.R. College · 2008–09</p>
              </div>
            </div>
          )}
          {era.id === "postgraduate" && (
            <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-2 gap-3" data-testid="pg-degrees">
              {["B.Ed. · Manair College of Education", "M.A. English · Kakatiya University"].map((d) => (
                <div key={d} className="rounded-lg border border-violet-500/20 bg-violet-950/20 px-3 py-2.5 text-[11px] text-violet-200 leading-snug">{d}</div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Reveal>
  );
}

export default function EducationPath() {
  return (
    <section id="home-eras" data-testid="section-eras" className="relative py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading
          index="04–07"
          kicker="THE EDUCATION YEARS"
          title={["Four chapters,", "_one climb._"]}
          sub="From school honours in Karimnagar to postgraduate degrees at Kakatiya University — every stage documented, every distinction earned."
        />
        <div className="space-y-16 md:space-y-24">
          {EDUCATION_ERAS.map((era, i) => (
            <EraBlock key={era.id} era={era} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
