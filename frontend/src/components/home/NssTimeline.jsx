import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Reveal, SectionHeading } from "@/components/motion/Reveal";
import { NSS_TIMELINE } from "@/data/content";
import archive from "@/data/archive.json";

const byId = Object.fromEntries(archive.map((i) => [i.id, i]));

const TIMELINE = NSS_TIMELINE.filter((e) => !["2012–2013", "2017–2018"].includes(e.year));

const WORK = [
  ["Leadership and responsibilities", "As Programme Officer at Vaagdevi Engineering College, Warangal, he guides NSS volunteers and their service activities."],
  ["Student participation", "Students take part as volunteers, learning teamwork and responsibility through direct service."],
  ["Community service", "Blood donation drives, plantations and support for orphanages."],
  ["Social awareness", "Awareness work draws on themes he has long served: health, voter participation and education."],
  ["Special camps", "His own camp experience, from village winter camps to university mega camps, is recorded in the timeline."],
  ["Youth development and impact", "Volunteers are encouraged to build confidence, leadership and a lasting habit of service."],
];

export default function NssTimeline() {
  const [active, setActive] = useState(0);
  const cur = TIMELINE[active];

  return (
    <section id="home-nss" data-testid="section-nss-journey" className="relative py-20 md:py-28 bg-gradient-to-b from-[#0a1226] via-[#080b16] to-[#0a0d16] overflow-hidden">
      <div className="absolute top-1/4 left-0 w-[40rem] h-[40rem] rounded-full opacity-10 blur-3xl pointer-events-none" style={{ background: "radial-gradient(circle, #2563eb, transparent 65%)" }} />
      <div className="max-w-7xl mx-auto px-5 md:px-8 relative">
        <SectionHeading
          index="08"
          kicker="NSS VOLUNTEER JOURNEY"
          title={["Not me,", "_but you._"]}
          sub="The heart of the story: two decades of the National Service Scheme — from the first camp certificate to the Darbar Hall of Rashtrapati Bhavan. Select a milestone on the timeline."
        />

        <div className="mt-6 overflow-x-auto archive-scroll pb-4" data-testid="nss-timeline-track">
          <div className="flex items-stretch gap-0 min-w-max px-1">
            {TIMELINE.map((t, i) => (
              <button
                key={t.year}
                data-testid={`nss-node-${i}`}
                onClick={() => setActive(i)}
                className="relative flex flex-col items-center px-4 md:px-7 group"
              >
                <span className={`font-editorial text-[10px] md:text-[11px] tracking-[0.2em] transition-colors ${active === i ? "text-gold" : "text-slate-500 group-hover:text-slate-300"}`}>{t.year}</span>
                <span className={`mt-3 w-3 h-3 rounded-full border-2 transition-all duration-300 ${active === i ? "bg-gold border-gold shadow-[0_0_18px_rgba(245,158,11,0.9)] scale-125" : "bg-transparent border-slate-600 group-hover:border-gold/60"}`} />
                {i < TIMELINE.length - 1 && <span className="absolute top-[2.35rem] left-1/2 w-full h-px bg-gradient-to-r from-slate-700 to-slate-800" />}
                <span className={`mt-3 h-px w-8 md:w-12 ${active === i ? "bg-gold" : "bg-transparent"}`} />
              </button>
            ))}
          </div>
        </div>

        <motion.div
          key={active}
          data-testid="nss-timeline-detail"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 grid lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-14 items-center"
        >
          <div>
            <p className="eyebrow">{cur.tag}</p>
            <h3 className="mt-3 font-display text-3xl md:text-4xl font-bold text-white">{cur.title}</h3>
            <p className="mt-5 text-[15px] leading-relaxed text-slate-400 max-w-xl">{cur.text}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {cur.imgs.filter((id) => byId[id]).map((id) => (
                <Link
                  key={id}
                  data-testid={`nss-evidence-link-${id}`}
                  to={`/archive?item=${id}`}
                  className="font-editorial text-[10px] tracking-[0.22em] uppercase text-gold border border-gold/30 hover:bg-gold hover:text-void transition-colors rounded-full px-4 py-2"
                >
                  Evidence {id} →
                </Link>
              ))}
            </div>
            <Link data-testid="nss-archive-cta" to="/archive" className="mt-8 inline-flex font-editorial text-[11px] tracking-[0.22em] uppercase text-slate-300 hover:text-gold transition-colors">
              Open the full NSS archive →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {cur.imgs.filter((id) => byId[id]).map((id, k) => (
              <Link key={id} to={`/archive?item=${id}`} data-testid={`nss-photo-${id}`} className={`group relative overflow-hidden rounded-xl border border-white/10 ${k % 2 === 1 ? "mt-8" : ""}`}>
                <img src={byId[id].thumb} alt={byId[id].title} loading="lazy" className="w-full h-52 md:h-64 object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050914]/90 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="font-editorial text-[9px] tracking-[0.25em] text-gold">{id}</p>
                  <p className="text-[11px] text-slate-200 truncate">{byId[id].title}</p>
                </div>
              </Link>
            ))}
          </div>
        </motion.div>
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-4" data-testid="nss-officer-work">
          {WORK.map(([t, d]) => (
            <div key={t} className="rounded-xl border border-white/8 bg-[#080d1a] p-5">
              <h3 className="font-display font-bold text-gold">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
