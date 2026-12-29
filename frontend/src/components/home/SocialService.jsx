import { Reveal, SectionHeading } from "@/components/motion/Reveal";
import { SOCIAL } from "@/data/content";

export default function SocialService() {
  return (
    <section id="home-service-areas" data-testid="section-social-service" className="relative py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading index="12" kicker={SOCIAL.kicker} title={SOCIAL.title} sub={SOCIAL.text} />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4" data-testid="social-areas">
          {SOCIAL.areas.map((a, i) => (
            <Reveal key={a} delay={0.05 * i}>
              <div className="group h-full rounded-xl border border-white/8 bg-[#080d1a] p-5 card-lift flex items-center gap-4">
                <span className="font-editorial text-[10px] text-gold tracking-[0.2em]">{String(i + 1).padStart(2, "0")}</span>
                <p className="text-sm font-semibold text-slate-200 group-hover:text-gold transition-colors">{a}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-wrap items-center gap-3" data-testid="social-districts">
            <p className="font-editorial text-[10px] tracking-[0.25em] text-slate-500 uppercase mr-2">Serving across</p>
            {SOCIAL.districts.map((d) => (
              <span key={d} className="rounded-full border border-royal/40 bg-royal/10 text-blue-200 px-4 py-1.5 text-xs hover:bg-royal/25 transition-colors cursor-default">{d}</span>
            ))}
          </div>
        </Reveal>

        <div id="home-telangana" data-testid="section-telangana" className="mt-20 rounded-3xl border border-white/8 overflow-hidden">
          <div className="grid lg:grid-cols-2">
            <div className="relative min-h-[18rem] lg:min-h-[24rem] group overflow-hidden">
              <img src={SOCIAL.telangana.img} alt="Public engagement during the Telangana movement" loading="lazy" className="absolute inset-0 w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050914]/80 via-transparent to-transparent" />
              <p className="absolute bottom-4 left-5 font-editorial text-[9px] tracking-[0.3em] text-slate-300 uppercase">From the archive · public assembly, Telangana movement era</p>
            </div>
            <div className="bg-gradient-to-br from-[#0c1220] to-[#070a13] p-8 md:p-12">
              <p className="eyebrow">{SOCIAL.telangana.kicker}</p>
              <h3 className="mt-4 font-display text-2xl md:text-4xl font-bold text-white leading-tight">{SOCIAL.telangana.title[0]} <span className="text-gold-grad italic">{SOCIAL.telangana.title[1]}</span></h3>
              <p className="mt-5 text-sm leading-relaxed text-slate-400">{SOCIAL.telangana.text}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
