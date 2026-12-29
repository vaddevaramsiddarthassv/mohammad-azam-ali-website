import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Search, LayoutGrid } from "lucide-react";
import CertificateViewer from "@/components/CertificateViewer";
import archive from "@/data/archive.json";

const CATS = ["All", "School Achievements", "Intermediate", "Undergraduate", "Post Graduation", "NSS Program Officer", "National Awards"];
const TYPES = { All: "All types", certificate: "Certificates", photo: "Photographs", clipping: "Press clippings", invitation: "Invitations", "id-card": "Identity cards", letter: "Letters" };

export default function Archive() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");
  const [type, setType] = useState("All");
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const c = params.get("cat");
    if (c && CATS.includes(c)) setCat(c);
    const it = params.get("item");
    if (it && archive.some((a) => a.id === it)) setOpenId(it);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return archive.filter((i) => {
      if (cat !== "All" && i.category !== cat) return false;
      if (type !== "All" && i.type !== type) return false;
      if (!q) return true;
      return [i.title, i.description, i.institution, i.date, i.period, i.id].filter(Boolean).join(" ").toLowerCase().includes(q);
    });
  }, [query, cat, type]);

  const openIndex = openId ? filtered.findIndex((i) => i.id === openId) : -1;

  const syncUrl = useCallback((id, category) => {
    const params = new URLSearchParams();
    if (id) params.set("item", id);
    if (category && category !== "All") params.set("cat", category);
    const qs = params.toString();
    window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname);
  }, []);

  useEffect(() => {
    syncUrl(openId, cat);
  }, [openId, cat, syncUrl]);

  const changeIndex = useCallback(
    (next) => {
      const item = filtered[next];
      if (item) setOpenId(item.id);
    },
    [filtered]
  );

  return (
    <main className="min-h-screen bg-void pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="flex items-center gap-3 text-slate-500 mb-6">
          <Link data-testid="archive-home-link" to="/" className="font-editorial text-[10px] tracking-[0.25em] uppercase hover:text-gold transition-colors">← Home</Link>
        </div>
        <p className="eyebrow">CERTIFICATES & DOCUMENTARY EVIDENCE</p>
        <h1 className="mt-3 font-display text-3xl md:text-5xl font-black text-white leading-tight">
          The <span className="text-gold-grad italic">evidence</span> archive.
        </h1>
        <p className="mt-4 max-w-2xl text-sm text-slate-400">Every certificate, photograph and press record — preserved in original form. Click any item to open the museum viewer with zoom, download, and previous/next navigation.</p>

        <div className="mt-8 glass rounded-2xl p-4 md:p-5 space-y-4" data-testid="archive-filters">
          <div className="relative">
            <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              data-testid="archive-search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by title, institution, year or archive ID…"
              className="w-full rounded-xl bg-[#050a16] border border-white/10 focus:border-gold focus:ring-2 focus:ring-gold/25 outline-none pl-11 pr-4 py-3 text-sm text-white placeholder:text-slate-600 transition-all"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto archive-scroll pb-1" data-testid="archive-category-filters">
            {CATS.map((c) => (
              <button
                key={c}
                data-testid={`archive-filter-${c.toLowerCase().replace(/\s+/g, "-")}`}
                onClick={() => setCat(c)}
                className={`shrink-0 px-4 py-2 rounded-full font-editorial text-[10px] tracking-[0.18em] uppercase border transition-all ${cat === c ? "bg-gold text-void border-gold" : "border-white/15 text-slate-300 hover:border-gold/50 hover:text-gold"}`}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="flex gap-2 overflow-x-auto archive-scroll pb-1" data-testid="archive-type-filters">
            {Object.entries(TYPES).map(([k, label]) => (
              <button
                key={k}
                data-testid={`archive-type-${k.toLowerCase()}`}
                onClick={() => setType(k)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full text-[10px] font-editorial tracking-[0.15em] uppercase border transition-all ${type === k ? "border-electric text-electric bg-electric/10" : "border-white/10 text-slate-500 hover:text-slate-300"}`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <p data-testid="archive-count" className="mt-6 font-editorial text-[10px] tracking-[0.3em] uppercase text-slate-500">
          Showing {filtered.length} of {archive.length} indexed records
        </p>

        <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4" data-testid="archive-grid">
          {filtered.map((item, idx) => (
            <motion.button
              key={item.id}
              data-testid={`archive-item-${item.id}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: Math.min(0.3, (idx % 10) * 0.025) }}
              onClick={() => setOpenId(item.id)}
              className="group relative rounded-xl overflow-hidden border border-white/8 bg-[#080d1a] text-left card-lift"
            >
              <div className="relative h-40 sm:h-48 overflow-hidden bg-[#04070f]">
                <img src={item.thumb} alt={item.title} loading="lazy" className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.05] transition-all duration-700" />
                <span className="absolute top-2 left-2 font-editorial text-[8px] tracking-[0.2em] bg-black/70 text-gold px-2 py-1 rounded">{item.id}</span>
                <span className="absolute top-2 right-2 font-editorial text-[8px] tracking-[0.15em] bg-black/70 text-slate-300 px-2 py-1 rounded uppercase">{item.type}</span>
              </div>
              <div className="p-3">
                <p className="text-[12px] font-semibold text-slate-200 leading-snug line-clamp-2 group-hover:text-gold transition-colors">{item.title}</p>
                <p className="mt-1.5 font-editorial text-[9px] tracking-[0.15em] text-slate-500 uppercase">{item.period} · {item.category}</p>
              </div>
            </motion.button>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="mt-16 text-center" data-testid="archive-empty">
            <LayoutGrid className="mx-auto text-slate-700" size={36} />
            <p className="mt-4 text-slate-400 text-sm">No records match your search. Try a different year, category or keyword.</p>
          </div>
        )}
      </div>

      <AnimatePresence>
        {openIndex >= 0 && (
          <CertificateViewer key="viewer" items={filtered} index={openIndex} onClose={() => setOpenId(null)} onChange={changeIndex} />
        )}
      </AnimatePresence>
    </main>
  );
}
