import { useState } from "react";
import { Mail, Globe, Youtube, Linkedin, MapPin, Send, Loader2, Facebook, Instagram, Twitter } from "lucide-react";
import { toast } from "sonner";
import { Reveal, SectionHeading } from "@/components/motion/Reveal";
import { CONTACT } from "@/data/content";
import axios from "axios";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in your name, email and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setSending(true);
    try {
      await axios.post(`${API}/contact`, form, { timeout: 20000 });
      toast.success("Message sent — thank you for reaching out.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (err) {
      toast.error(err?.response?.data?.detail || "Could not send the message right now. Please try again.");
    } finally {
      setSending(false);
    }
  };

  const details = [
    { icon: Mail, label: "Email", value: CONTACT.email, href: `mailto:${CONTACT.email}`, id: "email" },
    { icon: Globe, label: "Official website", value: "www.mohammadazamali.com", href: CONTACT.website, id: "website" },
    { icon: Youtube, label: "YouTube", value: "@azamactivist", href: CONTACT.youtube, id: "youtube" },
    { icon: Linkedin, label: "LinkedIn", value: "Dr. Mohammad Azam Ali", href: CONTACT.linkedin, id: "linkedin" },
    { icon: Instagram, label: "Instagram", value: "@mohammad_azam_ali_activist", href: CONTACT.instagram, id: "instagram" },
    { icon: Facebook, label: "Facebook", value: "mohd.azam.50115", href: CONTACT.facebook, id: "facebook" },
    { icon: Twitter, label: "X (Twitter)", value: "@azamactivist", href: CONTACT.x, id: "x" },
    { icon: MapPin, label: "Academic office", value: CONTACT.office, href: null, id: "office" },
  ];

  return (
    <section id="home-contact" data-testid="section-contact" className="relative py-20 md:py-28 bg-[#060b18] overflow-hidden">
      <div className="absolute -left-40 bottom-0 w-[36rem] h-[36rem] rounded-full opacity-10 blur-3xl pointer-events-none" style={{ background: "radial-gradient(circle, #f59e0b, transparent 65%)" }} />
      <div className="max-w-7xl mx-auto px-5 md:px-8 relative">
        <SectionHeading index="19" kicker={CONTACT.kicker} title={CONTACT.title} sub={CONTACT.text} />
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          <div className="grid sm:grid-cols-2 gap-3" data-testid="contact-details">
            {details.map((d, i) => (
              <Reveal key={d.id} delay={0.05 * i}>
                <div className="flex items-start gap-4 rounded-xl border border-white/8 bg-[#080d1a] p-5 card-lift">
                  <span className="mt-0.5 w-10 h-10 shrink-0 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-center text-gold"><d.icon size={17} /></span>
                  <div className="min-w-0">
                    <p className="font-editorial text-[9px] tracking-[0.28em] text-slate-500 uppercase">{d.label}</p>
                    {d.href ? (
                      <a data-testid={`contact-link-${d.id}`} href={d.href} target={d.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="text-sm text-slate-200 hover:text-gold transition-colors break-words">{d.value}</a>
                    ) : (
                      <p data-testid={`contact-value-${d.id}`} className="text-sm text-slate-200 break-words">{d.value}</p>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15}>
            <form onSubmit={submit} className="glass rounded-2xl p-6 md:p-8 space-y-4" data-testid="contact-form">
              <div className="grid sm:grid-cols-2 gap-4">
                <label className="block">
                  <span className="font-editorial text-[9px] tracking-[0.28em] text-slate-500 uppercase">Your name *</span>
                  <input data-testid="contact-input-name" value={form.name} onChange={set("name")} required className="mt-2 w-full rounded-lg bg-[#050a16] border border-white/10 focus:border-gold focus:ring-2 focus:ring-gold/30 outline-none px-4 py-3 text-sm text-white transition-all" placeholder="Full name" />
                </label>
                <label className="block">
                  <span className="font-editorial text-[9px] tracking-[0.28em] text-slate-500 uppercase">Your email *</span>
                  <input data-testid="contact-input-email" type="email" value={form.email} onChange={set("email")} required className="mt-2 w-full rounded-lg bg-[#050a16] border border-white/10 focus:border-gold focus:ring-2 focus:ring-gold/30 outline-none px-4 py-3 text-sm text-white transition-all" placeholder="you@example.com" />
                </label>
              </div>
              <label className="block">
                <span className="font-editorial text-[9px] tracking-[0.28em] text-slate-500 uppercase">Subject</span>
                <input data-testid="contact-input-subject" value={form.subject} onChange={set("subject")} className="mt-2 w-full rounded-lg bg-[#050a16] border border-white/10 focus:border-gold focus:ring-2 focus:ring-gold/30 outline-none px-4 py-3 text-sm text-white transition-all" placeholder="Speaking invitation, mentorship, collaboration…" />
              </label>
              <label className="block">
                <span className="font-editorial text-[9px] tracking-[0.28em] text-slate-500 uppercase">Message *</span>
                <textarea data-testid="contact-input-message" value={form.message} onChange={set("message")} required rows={5} className="mt-2 w-full rounded-lg bg-[#050a16] border border-white/10 focus:border-gold focus:ring-2 focus:ring-gold/30 outline-none px-4 py-3 text-sm text-white transition-all resize-none" placeholder="Write your message…" />
              </label>
              <button data-testid="contact-submit" type="submit" disabled={sending} className="w-full flex items-center justify-center gap-2 rounded-full bg-gold text-void font-editorial text-[11px] tracking-[0.25em] uppercase py-4 hover:bg-amber-300 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60">
                {sending ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />} {sending ? "Sending…" : "Send message"}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
