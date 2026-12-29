import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Newspaper } from "lucide-react";
import CertificateViewer from "@/components/CertificateViewer";
import archive from "@/data/archive.json";
import { PRESS_LIVE } from "@/data/gallery-live";
import { FILMS } from "@/data/content";

const PERIODS = ["All", "2006-2008", "2009-2010", "2010-2011", "2011-2014", "2012-2014", "Service Years"];

export default function Media() {
  const [period, setPeriod] = useState("All");
  const [openId, setOpenId] = useState(null);

  const clippings = useMemo(() => {
    const fromArchive = archive.filter((i) => i.type === "clipping");
    const live = PRESS_LIVE.map((p) => ({
      id: p.id, title: p.title, institution: "Press feature", date: null, type: "clipping",
      description: p.desc, period: "Service Years", category: "Media Coverage", year: 2015,
      img: p.src, thumb: p.src, pdf: null, pdfFile: null, pdfPage: null,
    }));
    const all = [...fromArchive, ...live];
    return period === "All" ? all : all.filter((i) => i.period === period);
  }, [period]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const it = params.get("item");
    if (it && clippings.some((c) => c.id === it)) setOpenId(it);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openIndex = openId ? clippings.findIndex((c) => c.id === openId) : -1;

  const groups = useMemo(() => {
    const g = {};
    clippings.forEach((c) => {
      g[c.period] = g[c.period] || [];
      g[c.period].push(c);
    });
    return Object.entries(g);
  }, [clippings]);

  return (
    <main className="min-h-screen bg-void pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex items-center gap-3 text-slate-500 mb-6">
          <Link data-testid="media-home-link" to="/" className="font-editorial text-[10px] tracking-[0.25em] uppercase hover:text-gold transition-colors">← Home</Link>
        </div>
        <p className="eyebrow">NEWSPAPER & MEDIA COVERAGE</p>
        <h1 className="mt-3 font-display text-3xl md:text-5xl font-black text-white leading-tight">
          The press <span className="text-gold-grad italic">kept score.</span>
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-slate-400">Newsprint evidence from Eenadu, Sakshi, Andhra Jyothi, The Hindu, Deccan Chronicle, The Hans India and more — dated wherever the clippings show it.</p>

        <div className="mt-10 grid sm:grid-cols-3 gap-4" data-testid="media-films">
          {FILMS.map((f) => (
            <a key={f.id} data-testid={`media-film-${f.id}`} href={`https://www.youtube.com/watch?v=${f.id}`} target="_blank" rel="noopener noreferrer" className="group relative rounded-xl overflow-hidden border border-white/10 card-lift">
              <img src={`https://img.youtube.com/vi/${f.id}/maxresdefault.jpg`} alt={f.title} loading="lazy" className="w-full aspect-video object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050914] via-black/20 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-4">
                <p className="font-editorial text-[9px] tracking-[0.25em] text-gold">{f.tag}</p>
                <p className="text-xs text-white mt-1">{f.title}</p>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-10 flex gap-2 overflow-x-auto archive-scroll pb-2" data-testid="media-period-filters">
          {PERIODS.map((p) => (
            <button
              key={p}
              data-testid={`media-filter-${p.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => setPeriod(p)}
              className={`shrink-0 px-4 py-2 rounded-full font-editorial text-[10px] tracking-[0.18em] uppercase border transition-all ${period === p ? "bg-gold text-void border-gold" : "border-white/15 text-slate-300 hover:border-gold/50 hover:text-gold"}`}
            >
              {p === "All" ? "All periods" : p}
            </button>
          ))}
        </div>

        <p data-testid="media-count" className="mt-5 font-editorial text-[10px] tracking-[0.3em] uppercase text-slate-500">{clippings.length} press records</p>

        {groups.map(([p, items]) => (
          <div key={p} className="mt-10">
            <div className="flex items-center gap-4 mb-5">
              <p className="font-editorial text-[11px] tracking-[0.3em] text-gold uppercase">{p === "Service Years" ? "Programme Officer & Service Years" : p}</p>
              <div className="flex-1 h-px bg-white/5" />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4" data-testid="media-grid">
              {items.map((c) => (
                <motion.button
                  key={c.id}
                  data-testid={`media-item-${c.id}`}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.4 }}
                  onClick={() => setOpenId(c.id)}
                  className="group relative rounded-xl overflow-hidden border border-white/8 bg-[#f7f3e9] text-left card-lift"
                >
                  <img src={c.thumb} alt={c.title} loading="lazy" className="w-full h-44 md:h-52 object-cover object-top" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent opacity-90" />
                  <div className="absolute bottom-0 inset-x-0 p-3">
                    <p className="flex items-center gap-1.5 font-editorial text-[8px] tracking-[0.2em] text-amber-300 uppercase"><Newspaper size={9} /> {c.institution || "Press"}</p>
                    <p className="text-[11px] text-white leading-snug mt-1 line-clamp-2">{c.title}</p>
                    {c.date && <p className="font-editorial text-[8px] text-slate-300 mt-1">{c.date}</p>}
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {openIndex >= 0 && <CertificateViewer key="media-viewer" items={clippings} index={openIndex} onClose={() => setOpenId(null)} onChange={(i) => setOpenId(clippings[i].id)} />}
      </AnimatePresence>
    </main>
  );
}
