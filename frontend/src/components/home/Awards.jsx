import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal, SectionHeading } from "@/components/motion/Reveal";
import { AWARDS, FILMS } from "@/data/content";

export default function Awards() {
  const [tab, setTab] = useState(0);
  const award = AWARDS[tab];

  return (
    <section id="home-awards" data-testid="section-national-awards" className="relative py-20 md:py-28 bg-[#070c18] overflow-hidden grain">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[70rem] h-[30rem] rounded-full opacity-[0.12] blur-3xl" style={{ background: "radial-gradient(ellipse, #f59e0b, transparent 65%)" }} />
      </div>
      <div className="max-w-7xl mx-auto px-5 md:px-8 relative">
        <SectionHeading
          index="09"
          kicker="NATIONAL AWARDS & RECOGNITION"
          title={["The nation's", "_highest honours._"]}
        />

        <Reveal>
          <div className="flex flex-wrap gap-3 mb-10" role="tablist" data-testid="awards-tabs">
            {AWARDS.map((a, i) => (
              <button
                key={a.id}
                data-testid={`awards-tab-${a.id}`}
                role="tab"
                aria-selected={tab === i}
                onClick={() => setTab(i)}
                className={`px-5 md:px-7 py-3 rounded-full font-editorial text-[10px] md:text-[11px] tracking-[0.22em] uppercase border transition-all duration-300 ${tab === i ? "bg-gold text-void border-gold shadow-[0_0_30px_rgba(245,158,11,0.35)]" : "border-white/15 text-slate-300 hover:border-gold/50 hover:text-gold"}`}
              >
                {a.name} · {a.years}
              </button>
            ))}
          </div>
        </Reveal>

        <AnimatePresence mode="wait">
          <motion.div
            key={award.id}
            data-testid="awards-panel"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-start">
              <div className="relative" data-testid="awards-photos">
                <div className="relative rounded-2xl overflow-hidden border border-gold/30 shadow-[0_30px_90px_rgba(0,0,0,0.8)]">
                  <img src={award.photos[0].src} alt={award.photos[0].caption} loading="lazy" className="w-full aspect-[4/3] object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050914]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-5">
                    <p className="text-sm text-slate-200">{award.photos[0].caption}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  {award.photos.slice(1).map((p) => (
                    <div key={p.src} className="relative rounded-xl overflow-hidden border border-white/10 group">
                      <img src={p.src} alt={p.caption} loading="lazy" className="w-full h-36 md:h-44 object-cover" />
                      <p className="absolute bottom-0 inset-x-0 bg-black/70 px-3 py-2 text-[10px] text-slate-300">{p.caption}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="eyebrow">{award.category.toUpperCase()}</p>
                <h3 className="mt-3 font-display text-3xl md:text-[2.6rem] font-black leading-tight text-gold-grad">{award.name}</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-slate-300">{award.text}</p>

                <dl className="mt-7 grid sm:grid-cols-2 gap-3">
                  {[
                    ["Award year", award.years],
                    ["Conferred by", award.presenter],
                    ["Venue", award.venue],
                    ["Ceremony / record", award.date],
                  ].map(([k, v]) => (
                    <div key={k} className="glass rounded-xl px-4 py-3.5">
                      <dt className="font-editorial text-[9px] tracking-[0.28em] text-slate-500 uppercase">{k}</dt>
                      <dd className="text-[13px] text-slate-100 mt-1 leading-snug">{v}</dd>
                    </div>
                  ))}
                </dl>

                <p className="eyebrow mt-9 mb-3">Documentary evidence</p>
                <div className="flex flex-wrap gap-2" data-testid="awards-evidence">
                  {award.evidence.map((id) => (
                    <Link key={id} data-testid={`award-evidence-${id}`} to={`/archive?item=${id}`} className="font-editorial text-[10px] tracking-[0.2em] uppercase rounded-full border border-gold/30 text-gold px-4 py-2 hover:bg-gold hover:text-void transition-colors">
                      {id} →
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <Reveal delay={0.1}>
          <div className="mt-16">
            <p className="eyebrow mb-5">Watch the moments</p>
            <div className="grid sm:grid-cols-3 gap-4" data-testid="awards-films">
              {FILMS.map((f) => (
                <a
                  key={f.id}
                  data-testid={`film-${f.id}`}
                  href={`https://www.youtube.com/watch?v=${f.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative rounded-xl overflow-hidden border border-white/10 card-lift"
                >
                  <img src={`https://img.youtube.com/vi/${f.id}/maxresdefault.jpg`} alt={f.title} loading="lazy" className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050914] via-black/30 to-transparent" />
                  <div className="absolute bottom-0 inset-x-0 p-4">
                    <p className="font-editorial text-[9px] tracking-[0.25em] text-gold">{f.tag}</p>
                    <p className="text-xs text-white mt-1">{f.title}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
