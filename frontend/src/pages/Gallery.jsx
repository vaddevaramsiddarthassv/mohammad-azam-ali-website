import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Lightbox from "@/components/Lightbox";
import { LIVE_PHOTOS, GALLERY_CATS } from "@/data/gallery-live";
import archive from "@/data/archive.json";

export default function Gallery() {
  const [cat, setCat] = useState("All");
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const c = params.get("cat");
    if (c && GALLERY_CATS.includes(c)) setCat(c);
  }, []);

  const items = useMemo(() => {
    const fromArchive = archive
      .filter((i) => i.type === "photo" && i.galleryCat)
      .map((i) => ({ id: i.id, src: i.img, thumb: i.thumb, title: i.title, cat: i.galleryCat, desc: i.description }));
    const live = LIVE_PHOTOS.filter((p) => p.cat !== "Media").map((p) => ({ ...p, thumb: p.src }));
    const all = [...live, ...fromArchive];
    return cat === "All" ? all : all.filter((i) => i.cat === cat);
  }, [cat]);

  const openIndex = openId ? items.findIndex((i) => i.id === openId) : -1;

  return (
    <main className="min-h-screen bg-void pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex items-center gap-3 text-slate-500 mb-6">
          <Link data-testid="gallery-home-link" to="/" className="font-editorial text-[10px] tracking-[0.25em] uppercase hover:text-gold transition-colors">← Home</Link>
        </div>
        <p className="eyebrow">PHOTO GALLERY</p>
        <h1 className="mt-3 font-display text-3xl md:text-5xl font-black text-white leading-tight">
          Moments from <span className="text-gold-grad italic">the journey.</span>
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-slate-400">Actual photographs from the archive — camps, ceremonies, stages and service. Captions describe only what the records show.</p>

        <div className="mt-8 flex gap-2 overflow-x-auto archive-scroll pb-2" data-testid="gallery-filters">
          {GALLERY_CATS.map((c) => (
            <button
              key={c}
              data-testid={`gallery-filter-${c.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => setCat(c)}
              className={`shrink-0 px-4 py-2 rounded-full font-editorial text-[10px] tracking-[0.18em] uppercase border transition-all ${cat === c ? "bg-gold text-void border-gold" : "border-white/15 text-slate-300 hover:border-gold/50 hover:text-gold"}`}
            >
              {c}
            </button>
          ))}
        </div>

        <p data-testid="gallery-count" className="mt-5 font-editorial text-[10px] tracking-[0.3em] uppercase text-slate-500">{items.length} photographs</p>

        <div className="mt-6 columns-2 md:columns-3 xl:columns-4 gap-4 [column-fill:balance]" data-testid="gallery-grid">
          {items.map((p, i) => (
            <motion.button
              key={p.id}
              data-testid={`gallery-item-${p.id}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.45, delay: Math.min(0.25, (i % 8) * 0.03) }}
              onClick={() => setOpenId(p.id)}
              className="group relative mb-4 w-full overflow-hidden rounded-xl border border-white/8 bg-[#080d1a] block"
            >
              <img src={p.thumb} alt={p.title} loading="lazy" className="block w-full h-auto transition-transform duration-700 group-hover:scale-[1.03]" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050914]/90 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 inset-x-0 p-3 text-left">
                <p className="font-editorial text-[8px] tracking-[0.25em] text-gold uppercase">{p.cat}</p>
                <p className="text-[11px] text-slate-200 leading-snug mt-0.5">{p.title}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {openIndex >= 0 && <Lightbox key="lightbox" items={items} index={openIndex} onClose={() => setOpenId(null)} onChange={(i) => setOpenId(items[i].id)} />}
      </AnimatePresence>
    </main>
  );
}
