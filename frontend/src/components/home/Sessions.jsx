import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Reveal, SectionHeading } from "@/components/motion/Reveal";
import Lightbox from "@/components/Lightbox";
import archive from "@/data/archive.json";
import { LIVE_PHOTOS } from "@/data/gallery-live";

const fromArchive = (cat) =>
  archive.filter((i) => i.type === "photo" && i.galleryCat === cat).map((i) => ({ id: i.id, src: i.img, thumb: i.thumb, title: i.title, desc: i.description }));

function SessionBlock({ id, kicker, title, text, photos, galleryCat, accent }) {
  const [open, setOpen] = useState(-1);
  const shown = photos.slice(0, 8);
  return (
    <div id={id} data-testid={id} className="rounded-3xl border border-white/8 bg-[#070c18] p-6 md:p-10">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
        <div>
          <p className={`font-editorial text-[10px] tracking-[0.3em] uppercase ${accent}`}>{kicker}</p>
          <h3 className="mt-2 font-display text-2xl md:text-3xl font-bold text-white">{title}</h3>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-400">{text}</p>
        </div>
        <Link data-testid={`${id}-gallery-link`} to={`/gallery?cat=${encodeURIComponent(galleryCat)}`} className="font-editorial text-[10px] tracking-[0.22em] uppercase text-gold border border-gold/30 hover:bg-gold hover:text-void transition-colors rounded-full px-5 py-2.5">
          All {photos.length} photos →
        </Link>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {shown.map((p, i) => (
          <button key={p.id} data-testid={`${id}-photo-${p.id}`} onClick={() => setOpen(i)} className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#04070f] aspect-[4/3]">
            <img src={p.thumb} alt={p.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-3 py-2 text-left text-[11px] text-slate-100 opacity-0 group-hover:opacity-100 transition-opacity">{p.title}</span>
          </button>
        ))}
      </div>
      <AnimatePresence>
        {open >= 0 && <Lightbox key={`${id}-lb`} items={shown} index={open} onClose={() => setOpen(-1)} onChange={setOpen} />}
      </AnimatePresence>
    </div>
  );
}

export default function Sessions() {
  const award = useMemo(() => [...LIVE_PHOTOS.filter((p) => p.cat === "Award Session").map((p) => ({ ...p, thumb: p.src })), ...fromArchive("Award Session")], []);
  const po = useMemo(() => fromArchive("NSS PO Session"), []);
  return (
    <section id="home-sessions" data-testid="section-sessions" className="relative py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-5 md:px-8 space-y-10">
        <SectionHeading kicker="SESSIONS" title={["Two stages,", "_two stories._"]} sub="The award ceremonies and the NSS Programme Officer years, kept as separate collections." />
        <Reveal>
          <SessionBlock
            id="award-session"
            kicker="AWARD SESSION"
            title="National award ceremonies"
            text="Photographs from the presentation of the Indira Gandhi NSS National Award (2012–13) and other national award ceremonies, with recipients and dignitaries."
            photos={award}
            galleryCat="Award Session"
            accent="text-gold"
          />
        </Reveal>
        <Reveal>
          <SessionBlock
            id="nss-po-session"
            kicker="NSS PO SESSION"
            title="NSS Programme Officer activities"
            text="As NSS Programme Officer at Vaagdevi Engineering College, Warangal: blood donation camps, plantation drives, volunteer programmes, certificate presentations and student sessions."
            photos={po}
            galleryCat="NSS PO Session"
            accent="text-electric"
          />
        </Reveal>
      </div>
    </section>
  );
}
