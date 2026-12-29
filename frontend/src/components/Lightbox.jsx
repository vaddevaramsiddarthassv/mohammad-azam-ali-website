import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from "lucide-react";

export default function Lightbox({ items, index, onClose, onChange }) {
  const item = items[index];
  const [zoom, setZoom] = useState(1);

  useEffect(() => setZoom(1), [index]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onChange(Math.max(0, index - 1));
      if (e.key === "ArrowRight") onChange(Math.min(items.length - 1, index + 1));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [index, items.length, onChange, onClose]);

  if (!item) return null;

  return (
    <motion.div data-testid="gallery-lightbox" className="fixed inset-0 z-[90] bg-[#03060d]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
        <button data-testid="lightbox-zoom-out" onClick={() => setZoom((z) => Math.max(0.5, z - 0.25))} className="p-2.5 rounded-full border border-white/15 text-slate-300 hover:text-gold hover:border-gold/50"><ZoomOut size={16} /></button>
        <button data-testid="lightbox-zoom-in" onClick={() => setZoom((z) => Math.min(4, z + 0.25))} className="p-2.5 rounded-full border border-white/15 text-slate-300 hover:text-gold hover:border-gold/50"><ZoomIn size={16} /></button>
        <button data-testid="lightbox-close" onClick={onClose} className="p-2.5 rounded-full border border-white/15 text-slate-300 hover:text-white"><X size={16} /></button>
      </div>
      <div className="h-full flex flex-col items-center justify-center px-4 pb-24 pt-14">
        <AnimatePresence mode="wait">
          <motion.img
            key={item.id}
            src={item.src}
            alt={item.title}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            style={{ transform: `scale(${zoom})`, maxWidth: "92vw", maxHeight: "72vh", objectFit: "contain" }}
            className="shadow-[0_20px_80px_rgba(0,0,0,0.7)]"
          />
        </AnimatePresence>
        <div className="mt-6 text-center max-w-2xl">
          <p data-testid="lightbox-title" className="font-display text-lg md:text-xl font-bold text-white">{item.title}</p>
          {item.desc && <p data-testid="lightbox-desc" className="mt-1 text-sm text-slate-400">{item.desc}</p>}
          <p data-testid="lightbox-position" className="mt-2 font-editorial text-[10px] tracking-[0.3em] text-gold uppercase">Photo {index + 1} of {items.length}</p>
        </div>
      </div>
      <button data-testid="lightbox-prev" disabled={index === 0} onClick={() => onChange(index - 1)} className="absolute left-3 md:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full border border-gold/40 text-gold hover:bg-gold hover:text-void transition-all disabled:opacity-20 disabled:pointer-events-none"><ChevronLeft size={20} /></button>
      <button data-testid="lightbox-next" disabled={index === items.length - 1} onClick={() => onChange(index + 1)} className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full border border-gold/40 text-gold hover:bg-gold hover:text-void transition-all disabled:opacity-20 disabled:pointer-events-none"><ChevronRight size={20} /></button>
    </motion.div>
  );
}
