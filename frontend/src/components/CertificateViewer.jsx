import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, Maximize, Minimize, RotateCw, Download, FileText, Share2, Link2, LayoutGrid } from "lucide-react";
import { toast } from "sonner";

const EASE = [0.22, 1, 0.36, 1];

export default function CertificateViewer({ items, index, onClose, onChange }) {
  const item = items[index];
  const [zoom, setZoom] = useState(1);
  const [rot, setRot] = useState(0);
  const [mode, setMode] = useState("image");
  const [pdfPage, setPdfPage] = useState(1);
  const [fs, setFs] = useState(false);

  const reset = useCallback(() => {
    setZoom(1);
    setRot(0);
    setMode("image");
    setPdfPage(1);
  }, []);

  useEffect(() => {
    reset();
  }, [index, reset]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const go = useCallback(
    (dir) => {
      const next = index + dir;
      if (next < 0 || next >= items.length) return;
      onChange(next);
    },
    [index, items.length, onChange]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "ArrowRight") go(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, onClose]);

  const related = useMemo(
    () => items.filter((i) => i.category === item.category && i.id !== item.id).slice(0, 8),
    [items, item]
  );

  const shareUrl = `${window.location.origin}/archive?item=${item.id}`;

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: item.title, text: `${item.title} — Azam Ali archive`, url: shareUrl });
        return;
      } catch (e) {
        if (e && e.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      toast.success("Certificate link copied");
    } catch (e) {
      toast.error("Could not copy the link");
    }
  };

  const download = () => {
    const a = document.createElement("a");
    a.href = item.pdf ? `${item.pdf.split("#")[0]}#page=${item.pdfPage}` : item.img;
    a.download = `${item.id}-${item.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`;
    a.target = "_blank";
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  const toggleFs = () => {
    const node = document.getElementById("viewer-shell");
    if (!document.fullscreenElement) {
      node?.requestFullscreen?.().then(() => setFs(true)).catch(() => toast.error("Full screen unavailable"));
    } else {
      document.exitFullscreen?.().then(() => setFs(false));
    }
  };

  if (!item) return null;

  return (
    <motion.div
      data-testid="certificate-viewer"
      className="fixed inset-0 z-[90] bg-[#04070f] flex flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div id="viewer-shell" className="flex-1 flex flex-col min-h-0 relative">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(1200px 500px at 50% -10%, rgba(245,158,11,0.07), transparent 60%)" }} />

        <div className="relative z-10 px-4 md:px-8 pt-4 pb-3 border-b border-white/10 bg-[#050a16]/90">
          <div className="max-w-6xl mx-auto flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="font-editorial text-[10px] tracking-[0.3em] text-gold uppercase">{item.category} · {item.type}</p>
              <h3 data-testid="viewer-title" className="font-display text-lg md:text-2xl font-bold text-white mt-1 truncate">{item.title}</h3>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button data-testid="viewer-share" onClick={share} title="Share certificate" className="p-2.5 rounded-full border border-white/15 text-slate-300 hover:text-gold hover:border-gold/50 transition-colors">
                <Share2 size={16} />
              </button>
              <button data-testid="viewer-copy-link" onClick={async () => { try { await navigator.clipboard.writeText(shareUrl); toast.success("Certificate link copied"); } catch (e) { toast.error("Could not copy"); } }} title="Copy certificate link" className="p-2.5 rounded-full border border-white/15 text-slate-300 hover:text-gold hover:border-gold/50 transition-colors">
                <Link2 size={16} />
              </button>
              <button data-testid="viewer-close" onClick={onClose} title="Close" className="p-2.5 rounded-full border border-white/15 text-slate-300 hover:text-white hover:border-white/50 transition-colors">
                <X size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex-1 min-h-0 overflow-y-auto archive-scroll">
          <div className="max-w-6xl mx-auto px-4 md:px-8 py-6">
            <div className="grid lg:grid-cols-[300px_1fr] gap-6">
              <aside className="lg:sticky lg:top-0 self-start">
                <dl className="space-y-3 text-sm">
                  {item.date && (
                    <div>
                      <dt className="font-editorial text-[10px] tracking-[0.25em] text-slate-500 uppercase">Date / Year</dt>
                      <dd data-testid="viewer-date" className="text-slate-200">{item.date}</dd>
                    </div>
                  )}
                  {item.institution && (
                    <div>
                      <dt className="font-editorial text-[10px] tracking-[0.25em] text-slate-500 uppercase">Institution</dt>
                      <dd data-testid="viewer-institution" className="text-slate-200">{item.institution}</dd>
                    </div>
                  )}
                  <div>
                    <dt className="font-editorial text-[10px] tracking-[0.25em] text-slate-500 uppercase">Category</dt>
                    <dd data-testid="viewer-category" className="text-slate-200">{item.category}</dd>
                  </div>
                  <div>
                    <dt className="font-editorial text-[10px] tracking-[0.25em] text-slate-500 uppercase">Archive ID</dt>
                    <dd data-testid="viewer-id" className="font-editorial text-gold">{item.id}</dd>
                  </div>
                </dl>
                <p data-testid="viewer-description" className="mt-4 text-[13px] leading-relaxed text-slate-300">{item.description}</p>
                {item.significance && (
                  <div className="mt-4 rounded-lg border border-gold/25 bg-gold/5 px-4 py-3" data-testid="viewer-significance">
                    <p className="font-editorial text-[10px] tracking-[0.25em] text-gold uppercase">Significance</p>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-slate-300">{item.significance}</p>
                  </div>
                )}
                <div className="mt-5 flex flex-col gap-2">
                  {item.pdf && (
                    <>
                      <button data-testid="viewer-open-pdf" onClick={() => setMode(mode === "pdf" ? "image" : "pdf")} className="w-full flex items-center gap-2 justify-center text-xs font-editorial tracking-[0.15em] uppercase border border-gold/40 text-gold hover:bg-gold hover:text-void transition-colors rounded-full py-2.5">
                        <FileText size={14} /> {mode === "pdf" ? "View image scan" : "Open original PDF"}
                      </button>
                      <a data-testid="viewer-download" href={item.pdf} target="_blank" rel="noopener noreferrer" className="w-full flex items-center gap-2 justify-center text-xs font-editorial tracking-[0.15em] uppercase border border-white/15 text-slate-300 hover:border-gold/50 hover:text-gold transition-colors rounded-full py-2.5">
                        <Download size={14} /> Download original
                      </a>
                    </>
                  )}
                  {!item.pdf && (
                    <a data-testid="viewer-download" href={item.img} target="_blank" rel="noopener noreferrer" className="w-full flex items-center gap-2 justify-center text-xs font-editorial tracking-[0.15em] uppercase border border-white/15 text-slate-300 hover:border-gold/50 hover:text-gold transition-colors rounded-full py-2.5">
                      <Download size={14} /> Download photograph
                    </a>
                  )}
                </div>
              </aside>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2">
                    <button data-testid="viewer-zoom-out" onClick={() => setZoom((z) => Math.max(0.4, +(z - 0.25).toFixed(2)))} title="Zoom out" className="p-2.5 rounded-full border border-white/15 text-slate-300 hover:text-gold hover:border-gold/50"><ZoomOut size={15} /></button>
                    <span data-testid="viewer-zoom-level" className="font-editorial text-[11px] text-slate-400 w-12 text-center">{Math.round(zoom * 100)}%</span>
                    <button data-testid="viewer-zoom-in" onClick={() => setZoom((z) => Math.min(4, +(z + 0.25).toFixed(2)))} title="Zoom in" className="p-2.5 rounded-full border border-white/15 text-slate-300 hover:text-gold hover:border-gold/50"><ZoomIn size={15} /></button>
                    <button data-testid="viewer-fit" onClick={() => { setZoom(1); setRot(0); }} title="Fit to screen" className="p-2.5 rounded-full border border-white/15 text-slate-300 hover:text-gold hover:border-gold/50"><Minimize size={15} /></button>
                    <button data-testid="viewer-rotate" onClick={() => setRot((r) => r + 90)} title="Rotate" className="p-2.5 rounded-full border border-white/15 text-slate-300 hover:text-gold hover:border-gold/50"><RotateCw size={15} /></button>
                    <button data-testid="viewer-fullscreen" onClick={toggleFs} title="Full screen" className="p-2.5 rounded-full border border-white/15 text-slate-300 hover:text-gold hover:border-gold/50"><Maximize size={15} /></button>
                  </div>
                  {mode === "pdf" && item.pdf && (
                    <div className="flex items-center gap-2" data-testid="viewer-pdf-pagenav">
                      <button data-testid="viewer-page-prev" disabled={pdfPage <= 1} onClick={() => setPdfPage((p) => Math.max(1, p - 1))} className="px-3 py-1.5 rounded-full border border-white/15 text-slate-300 disabled:opacity-30 hover:text-gold text-xs font-editorial">PAGE −</button>
                      <span data-testid="viewer-page-indicator" className="font-editorial text-[11px] text-gold">PDF PAGE {pdfPage}</span>
                      <button data-testid="viewer-page-next" disabled={pdfPage >= (item.pdfPages || 99)} onClick={() => setPdfPage((p) => p + 1)} className="px-3 py-1.5 rounded-full border border-white/15 text-slate-300 disabled:opacity-30 hover:text-gold text-xs font-editorial">PAGE +</button>
                    </div>
                  )}
                </div>

                <div className="relative rounded-xl border border-white/10 bg-[#02040a] overflow-hidden flex items-center justify-center min-h-[46vh] md:min-h-[58vh]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={item.id + mode + (mode === "pdf" ? pdfPage : "")}
                      data-testid="viewer-canvas"
                      initial={{ opacity: 0, scale: 0.985 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.985 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="w-full h-full flex items-center justify-center p-2 md:p-4"
                    >
                      {mode === "pdf" && item.pdf ? (
                        <iframe
                          title={`${item.title} — original PDF`}
                          src={`${item.pdf.split("#")[0]}#page=${pdfPage}`}
                          className="w-full rounded-lg bg-white"
                          style={{ height: "70vh", minHeight: 420 }}
                        />
                      ) : (
                        <motion.img
                          src={item.img}
                          alt={item.title}
                          drag={zoom > 1}
                          dragMomentum={false}
                          dragElastic={0.12}
                          style={{ scale: zoom, rotate: rot, maxWidth: "100%", maxHeight: "72vh", objectFit: "contain" }}
                          className="cursor-grab active:cursor-grabbing shadow-[0_20px_80px_rgba(0,0,0,0.7)]"
                        />
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {related.length > 0 && (
              <div className="mt-10" data-testid="viewer-related">
                <p className="eyebrow mb-4">Related Achievements</p>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-8 gap-3">
                  {related.map((r) => (
                    <button
                      key={r.id}
                      data-testid={`viewer-related-${r.id}`}
                      onClick={() => onChange(items.findIndex((x) => x.id === r.id))}
                      className="group relative rounded-lg overflow-hidden border border-white/10 hover:border-gold/60 transition-colors"
                    >
                      <img src={r.thumb} alt={r.title} loading="lazy" className="w-full h-20 md:h-24 object-cover group-hover:scale-105 transition-transform duration-500" />
                      <span className="absolute inset-x-0 bottom-0 bg-black/70 text-[9px] font-editorial text-slate-200 px-1.5 py-1 truncate">{r.id}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="relative z-10 border-t border-white/10 bg-[#050a16]/95 px-4 md:px-8 py-3">
          <div className="max-w-6xl mx-auto flex items-center justify-between gap-3">
            <button
              data-testid="viewer-prev"
              disabled={index === 0}
              onClick={() => go(-1)}
              className="flex items-center gap-2 text-xs md:text-sm font-editorial tracking-[0.18em] uppercase px-4 md:px-6 py-3 rounded-full border border-gold/40 text-gold hover:bg-gold hover:text-void transition-all disabled:opacity-25 disabled:pointer-events-none"
            >
              <ChevronLeft size={16} /> Previous
            </button>
            <div className="text-center">
              <p data-testid="viewer-position" className="font-editorial text-[10px] md:text-[11px] tracking-[0.3em] text-slate-400 uppercase">
                Certificate {String(index + 1).padStart(2, "0")} of {items.length}
              </p>
              <button data-testid="viewer-back-archive" onClick={onClose} className="mt-1 inline-flex items-center gap-1.5 text-[10px] font-editorial tracking-[0.2em] uppercase text-slate-500 hover:text-gold transition-colors">
                <LayoutGrid size={11} /> Back to archive
              </button>
            </div>
            <button
              data-testid="viewer-next"
              disabled={index === items.length - 1}
              onClick={() => go(1)}
              className="flex items-center gap-2 text-xs md:text-sm font-editorial tracking-[0.18em] uppercase px-4 md:px-6 py-3 rounded-full border border-gold/40 text-gold hover:bg-gold hover:text-void transition-all disabled:opacity-25 disabled:pointer-events-none"
            >
              Next <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
