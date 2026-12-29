import { Link } from "react-router-dom";
import { Mail, Globe, Youtube, Linkedin, Facebook, Instagram, Twitter } from "lucide-react";
import { CONTACT, SITE, LOGO } from "@/data/content";

export default function Footer() {
  return (
    <footer data-testid="site-footer" className="relative border-t border-white/5 bg-[#040711]">
      <div className="max-w-7xl mx-auto px-5 md:px-8 py-14 grid md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-3">
            <img src={LOGO} alt="MAA logo" className="w-14 h-14 rounded-full ring-1 ring-gold/40" />
            <div>
              <p className="font-display font-bold tracking-[0.16em] text-white">MAA · MOHAMMAD AZAM ALI</p>
              <p className="mt-1 font-editorial text-[10px] tracking-[0.28em] text-gold">{SITE.motto}</p>
            </div>
          </div>
          <div className="mt-5 flex items-center gap-3">
            <a data-testid="footer-email" href={`mailto:${CONTACT.email}`} className="text-slate-400 hover:text-gold transition-colors" aria-label="Email"><Mail size={17} /></a>
            <a data-testid="footer-instagram" href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-gold transition-colors" aria-label="Instagram"><Instagram size={17} /></a>
            <a data-testid="footer-facebook" href={CONTACT.facebook} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-gold transition-colors" aria-label="Facebook"><Facebook size={17} /></a>
            <a data-testid="footer-x" href={CONTACT.x} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-gold transition-colors" aria-label="X"><Twitter size={17} /></a>
            <a data-testid="footer-website" href={CONTACT.website} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-gold transition-colors" aria-label="Website"><Globe size={17} /></a>
            <a data-testid="footer-youtube" href={CONTACT.youtube} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-gold transition-colors" aria-label="YouTube"><Youtube size={17} /></a>
            <a data-testid="footer-linkedin" href={CONTACT.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-gold transition-colors" aria-label="LinkedIn"><Linkedin size={17} /></a>
          </div>
        </div>
        <div className="text-sm text-slate-400">
          <p className="eyebrow mb-4">Explore</p>
          <div className="grid grid-cols-2 gap-2">
            <Link data-testid="footer-link-archive" to="/archive" className="hover:text-gold transition-colors">Certificate Archive</Link>
            <Link data-testid="footer-link-gallery" to="/gallery" className="hover:text-gold transition-colors">Photo Gallery</Link>
            <Link data-testid="footer-link-media" to="/media" className="hover:text-gold transition-colors">Media Coverage</Link>
          </div>
        </div>
        <div className="text-sm text-slate-400">
          <p className="eyebrow mb-4">Recognition</p>
          <p>Indira Gandhi NSS National Award (2012–13) · Rashtrapati Bhavan</p>
          <p className="mt-2">National Youth Award (2017–18) · Ministry of Youth Affairs &amp; Sports</p>
        </div>
      </div>
      <div className="border-t border-white/5 py-5 text-center text-[11px] font-editorial tracking-[0.25em] text-slate-600 uppercase">
        © {new Date().getFullYear()} MAA · Mohammad Azam Ali · {SITE.domain}
      </div>
    </footer>
  );
}
