import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FileBadge, CalendarDays, MapPin, Lightbulb, ChevronDown } from "lucide-react";
import { Reveal, SectionHeading } from "@/components/motion/Reveal";
import CertificateViewer from "@/components/CertificateViewer";
import archive from "@/data/archive.json";

const CERT_TYPES = ["certificate", "invitation", "id-card"];
const CATS = ["All", "School Achievements", "Intermediate", "Undergraduate", "Post Graduation", "NSS Program Officer", "National Awards"];
const STEP = 12;

const when = (c) => c.date || c.period || String(c.year);
const where = (c) => c.institution || "Not stated on the record";

function Row({ icon: Icon, label, value, tone }) {
  return (
    <div className="flex gap-2.5">
      <Icon size={14} className={`mt-0.5 shrink-0 ${tone}`} />
      <p className="text-[12.5px] leading-snug text-slate-300">
        <span className={`font-editorial text-[9px] tracking-[0.22em] uppercase mr-1.5 ${tone}`}>{label}</span>
        {value}
      </p>
    </div>
  );
}

export default function Certificates() {
  const all = useMemo(() => archive.filter((i) => CERT_TYPES.includes(i.type)), []);
  const [cat, setCat] = useState("All");
  const [limit, setLimit] = useState(STEP);
  const [openId, setOpenId] = useState(null);

  const list = useMemo(() => (cat === "All" ? all : all.filter((i) => i.category === cat)), [all, cat]);
  const shown = list.slice(0, limit);
  const openIndex = openId ? list.findIndex((i) => i.id === openId) : -1;
  const counts = useMemo(() => Object.fromEntries(CATS.map((c) => [c, c === "All" ? all.length : all.filter((i) => i.category === c).length])), [all]);

  return (
    <section id="home-certificates" data-testid="section-certificates" className="relative py-20 md:py-24 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true" style={{ background: "radial-gradient(900px 420px at 10% 0%, rgba(245,158,11,0.09), transparent 70%), radial-gradient(900px 420px at 95% 80%, rgba(37,99,235,0.11), transparent 70%)" }} />
      <div className="max-w-7xl mx-auto px-5 md:px-8 relative">
        <SectionHeading
          kicker="CERTIFICATES & RECOGNITIONS"
          title={["Every certificate,", "_in context._"]}
          sub={`All ${all.length} certificates and award records from the archive, in chronological order. Each shows what it is, when, where and why it matters. Tap any card to open the original.`}
        />

        <Reveal>
          <div className="flex gap-2 overflow-x-auto archive-scroll pb-2 mb-8" data-testid="certificates-filters">
            {CATS.filter((c) => counts[c] > 0).map((c) => (
              <button
                key={c}
                data-testid={`certificates-filter-${c.toLowerCase().replace(/\s+/g, "-")}`}
                onClick={() => { setCat(c); setLimit(STEP); }}
                className={`shrink-0 px-4 py-2 rounded-full font-editorial text-[10px] tracking-[0.18em] uppercase border transition-all ${cat === c ? "bg-gold text-void border-gold" : "border-white/15 text-slate-300 hover:border-gold/50 hover:text-gold"}`}
              >
                {c} · {counts[c]}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4" data-testid="certificates-grid">
          {shown.map((c, i) => (
            <motion.button
              key={c.id}
              data-testid={`certificate-card-${c.id}`}
              onClick={() => setOpenId(c.id)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.06 }}
              className="group h-full flex flex-col text-left rounded-2xl border border-white/10 overflow-hidden card-lift"
            >
              <div className="relative h-44 bg-gradient-to-br from-[#f8f5ec] to-[#ece6d6] overflow-hidden">
                <img src={c.thumb} alt={c.title} loading="lazy" className="w-full h-full object-contain p-2 group-hover:scale-[1.04] transition-transform duration-700" />
                <span className="absolute top-2.5 left-2.5 font-editorial text-[8px] tracking-[0.2em] bg-black/70 text-gold px-2 py-1 rounded">{c.id} · {c.category}</span>
              </div>
              <div className="p-5 flex-1 flex flex-col gap-2.5">
                <p className="font-display text-[15px] font-bold text-white group-hover:text-gold-light transition-colors">
                  {c.title}
                </p>
                <Row icon={FileBadge} label="What" value={c.description} tone="text-gold" />
                <Row icon={CalendarDays} label="When" value={when(c)} tone="text-electric" />
                <Row icon={MapPin} label="Where" value={where(c)} tone="text-blue-300" />
                <Row icon={Lightbulb} label="Why" value={c.significance} tone="text-violet-300" />
              </div>
            </motion.button>
          ))}
        </div>

        {list.length > shown.length && (
          <div className="mt-10 text-center">
            <button
              data-testid="certificates-show-more"
              onClick={() => setLimit((l) => l + STEP * 2)}
              className="inline-flex items-center gap-2 rounded-full border border-gold/40 text-gold hover:bg-gold hover:text-void font-editorial text-[11px] tracking-[0.22em] uppercase px-7 py-3.5 transition-colors"
            >
              Show more certificates ({list.length - shown.length} remaining) <ChevronDown size={15} />
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {openIndex >= 0 && <CertificateViewer key="cert-viewer" items={list} index={openIndex} onClose={() => setOpenId(null)} onChange={(n) => setOpenId(list[n].id)} />}
      </AnimatePresence>
    </section>
  );
}
