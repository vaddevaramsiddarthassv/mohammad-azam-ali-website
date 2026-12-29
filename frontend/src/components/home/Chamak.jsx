import { Reveal, SectionHeading } from "@/components/motion/Reveal";
import { CHAMAK } from "@/data/content";

export default function Chamak() {
  return (
    <section id="home-chamak" data-testid="section-chamak" className="relative py-20 md:py-24">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading kicker="CHAMAK FOUNDATION NGO" title={["Shine through", "_education._"]} />
        <Reveal>
          <p className="max-w-3xl text-base leading-relaxed text-slate-300">Chamak Foundation (Chamak Padhai Se), Telangana, led by Founder President Dr. Mohammad Azam Ali, works with underprivileged and marginalised students through education, mentoring and community initiatives.</p>
          <p className="mt-4 max-w-3xl text-sm text-slate-300"><strong className="text-gold">Vision: </strong>{CHAMAK.vision}</p>
          <p className="mt-2 max-w-3xl text-sm text-slate-300"><strong className="text-gold">Mission: </strong>{CHAMAK.mission}</p>
        </Reveal>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CHAMAK.programmes.map((p) => (
            <div key={p.t} className="rounded-xl border border-white/8 bg-[#080d1a] p-5">
              <h3 className="font-display font-bold text-gold">{p.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{p.d}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 grid sm:grid-cols-3 gap-4">
          {CHAMAK.photos.map((p) => (
            <figure key={p.src}>
              <img src={p.src} alt={p.caption} loading="lazy" className="w-full aspect-[4/3] object-cover rounded-xl border border-white/10" />
              <figcaption className="mt-2 text-xs text-slate-400">{p.caption}</figcaption>
            </figure>
          ))}
        </div>
        <a href={CHAMAK.url} target="_blank" rel="noopener noreferrer" className="inline-block mt-8 rounded-full border border-gold/40 text-gold px-6 py-3 text-xs tracking-[0.2em] uppercase hover:bg-gold hover:text-void">Visit Chamak Foundation</a>
      </div>
    </section>
  );
}
