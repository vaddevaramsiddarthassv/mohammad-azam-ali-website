import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { User, GraduationCap, HeartHandshake, ShieldCheck, Users, Sparkles, Award, Images, Newspaper, Mail, ArrowUpRight } from "lucide-react";
import { Reveal, SectionHeading, scrollToId } from "@/components/motion/Reveal";

const OVERVIEW =
  "Explore the journey of Mohammad Azam Ali through his academic achievements, professional experiences, leadership journey, social-service initiatives and commitment to youth empowerment. Discover his contributions through NSS activities, Programme Officer responsibilities, community development programmes, awareness campaigns, recognitions, awards, media coverage and memorable moments. This portfolio brings together his educational journey, service-oriented work, leadership experiences and contributions towards building a responsible and empowered society.";

const TONES = {
  gold: { ring: "hover:border-gold/60", icon: "from-amber-300/25 to-gold/10 text-gold border-gold/40", glow: "rgba(245,158,11,0.22)" },
  royal: { ring: "hover:border-blue-400/60", icon: "from-blue-500/25 to-royal/10 text-blue-300 border-blue-400/40", glow: "rgba(37,99,235,0.25)" },
  cyan: { ring: "hover:border-electric/60", icon: "from-cyan-400/25 to-electric/10 text-electric border-electric/40", glow: "rgba(34,211,238,0.22)" },
  violet: { ring: "hover:border-violet-400/60", icon: "from-violet-500/25 to-royalpurple/10 text-violet-300 border-violet-400/40", glow: "rgba(124,58,237,0.25)" },
};

const CARDS = [
  { t: "About MAA", d: "A brief profile: background, leadership and mission.", icon: User, to: "home-about", tone: "gold" },
  { t: "Academic Life", d: "Early life, education years and qualifications.", icon: GraduationCap, to: "home-academic", tone: "royal" },
  { t: "Social Service", d: "Community service, awareness and citizen engagement.", icon: HeartHandshake, to: "home-social", tone: "cyan" },
  { t: "NSS & Programme Officer", d: "From NSS volunteer to Programme Officer.", icon: ShieldCheck, to: "home-nss", tone: "violet" },
  { t: "Ward-Level Sessions", d: "Session collections with photographs and details.", icon: Users, to: "home-sessions", tone: "gold" },
  { t: "Youth Empowerment", d: "Teaching, mentoring and student development.", icon: Sparkles, to: "home-teaching", tone: "royal" },
  { t: "Achievements & Awards", d: "Indira Gandhi NSS National Award and National Youth Award.", icon: Award, to: "home-awards", tone: "cyan" },
  { t: "Gallery", d: "Memorable moments in original photographs.", icon: Images, to: "/gallery", tone: "violet" },
  { t: "Media & Recognition", d: "Newspaper coverage and press records.", icon: Newspaper, to: "/media", tone: "gold" },
  { t: "Contact", d: "Get in touch for invitations and collaborations.", icon: Mail, to: "home-contact", tone: "royal" },
];

export default function Overview() {
  const navigate = useNavigate();
  const go = (to) => (to.startsWith("/") ? navigate(to) : scrollToId(to));
  return (
    <section id="home-overview" data-testid="section-overview" className="relative py-20 md:py-24 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true" style={{ background: "radial-gradient(900px 380px at 15% 0%, rgba(37,99,235,0.14), transparent 70%), radial-gradient(800px 380px at 90% 100%, rgba(245,158,11,0.10), transparent 70%), radial-gradient(700px 320px at 60% 40%, rgba(124,58,237,0.08), transparent 70%)" }} />
      <div className="max-w-7xl mx-auto px-5 md:px-8 relative">
        <SectionHeading kicker="WEBSITE OVERVIEW" title={["Explore My Journey", "_& Contributions_"]} />
        <Reveal>
          <p data-testid="overview-text" className="max-w-4xl text-[15px] sm:text-base leading-relaxed text-slate-300">{OVERVIEW}</p>
        </Reveal>
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4" data-testid="overview-cards">
          {CARDS.map((c, i) => {
            const tone = TONES[c.tone];
            return (
              <motion.button
                key={c.t}
                data-testid={`overview-card-${c.t.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                onClick={() => go(c.to)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: (i % 5) * 0.06 }}
                whileHover={{ y: -6, boxShadow: `0 18px 50px rgba(0,0,0,0.5), 0 0 36px ${tone.glow}` }}
                whileTap={{ scale: 0.98 }}
                className={`group h-full flex flex-col justify-start text-left rounded-2xl border border-white/10 bg-gradient-to-br from-[#0b1430] via-[#090f22] to-[#070b18] p-4 sm:p-5 transition-colors duration-300 ${tone.ring}`}
              >
                <div className="flex items-start justify-between">
                  <span className={`w-11 h-11 rounded-xl border bg-gradient-to-br flex items-center justify-center ${tone.icon}`}>
                    <c.icon size={19} />
                  </span>
                  <ArrowUpRight size={16} className="text-slate-500 group-hover:text-gold group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <p className="mt-4 font-display text-[13px] sm:text-[15px] font-bold text-white group-hover:text-gold-light transition-colors">{c.t}</p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-slate-400">{c.d}</p>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
