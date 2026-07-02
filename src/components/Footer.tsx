import { useState, FormEvent } from "react";
import { Mail, Instagram, Compass, Heart, ShieldAlert, FileText, Send, Sparkles, X, Facebook } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FooterProps {
  onNavigate: (tab: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const [newsEmail, setNewsEmail] = useState("");
  const [success, setSuccess] = useState(false);
  const [isLinkTreeOpen, setIsLinkTreeOpen] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!newsEmail.trim()) return;

    // Simulate luxury newsletter tracking subscription
    setSuccess(true);
    setTimeout(() => {
      setNewsEmail("");
    }, 4000);
  };

  // Curated elegant visual slots representing Instagram collage of luxury lifestyles
  const instagramPhotos = [
    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=200", // beautiful model
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=200", // Japandi marble lounge
    "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=200", // trenchcoat
    "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=200"  // Parisian ceiling
  ];

  return (
    <footer className="w-full bg-luxury-black text-white py-12 md:py-20 px-6 md:px-12 border-t border-zinc-900" id="palms-couture-imperial-footer">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        
        {/* BRAND COLUMN */}
        <div className="space-y-4">
          <span className="font-serif text-lg tracking-[0.25em] font-medium uppercase text-gold-light">
            PALMS COUTURE
          </span>
          <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
            Bridging the physical boundaries between wardrobe and shelter. Handcrafted haute couture silhouette tailoring aligned to brutal, natural interior stone configurations.
          </p>
          <div className="pt-2 text-zinc-500 text-[10px] space-y-1 font-mono uppercase">
            <p className="flex items-center gap-1"><Compass className="w-3" /> Atelier Suite: Mayfair, London W1</p>
            <p className="flex items-center gap-1"><Compass className="w-3" /> Stoneworks: Cotswolds Gallery, UK</p>
          </div>
        </div>

        {/* BRIDGES NAVIGATION */}
        <div className="space-y-4">
          <h4 className="text-xs uppercase tracking-widest text-gold-base font-mono font-bold">The Collections</h4>
          <div className="flex flex-col gap-2">
            {[
              { id: "home", label: "Heritage Home" },
              { id: "about", label: "The Atelier Story" },
              { id: "fashion", label: "Haute Couture" },
              { id: "interior", label: "Sartorial Space" },
              { id: "services", label: "Custom Sourcing" }
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                className="text-xs text-zinc-400 hover:text-gold-light text-left transition font-sans hover:translate-x-1 duration-200 cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>

        {/* NEWSLETTER */}
        <div className="space-y-4">
          <h4 className="text-xs uppercase tracking-widest text-gold-base font-mono font-bold">Private Ledger Newsletter</h4>
          <p className="text-xs text-zinc-400">
            Receive exclusive invitations to private seasonal lookbooks, runway stream coordinates, and marble collection alerts.
          </p>

          {success ? (
            <div className="p-3 bg-gold-dark/10 border border-gold-base/30 text-gold-light rounded text-xs leading-relaxed animate-soft-fade">
              <Sparkles className="w-4 h-4 mb-1" />
              Your private address has been recorded in our sourcing archive database.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                required
                value={newsEmail}
                onChange={(e) => setNewsEmail(e.target.value)}
                placeholder="vip@yourdomain.com"
                className="flex-1 bg-zinc-950 border border-zinc-850 px-3 py-2 text-xs rounded focus:outline-none focus:border-gold-base text-white"
              />
              <button
                type="submit"
                className="p-2 border border-gold-base bg-gold-dark/20 text-gold-light hover:bg-gold-base hover:text-luxury-black font-semibold rounded transition shrink-0 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>

        {/* COLLAGE FEED */}
        <div className="space-y-4">
          <h4 className="text-xs uppercase tracking-widest text-gold-base font-mono font-bold">Instagram @PALMSCOUTURE</h4>
          <div className="grid grid-cols-4 gap-1.5 pt-1">
            {instagramPhotos.map((url, index) => (
              <div key={index} className="aspect-square bg-zinc-900 border border-zinc-800 overflow-hidden rounded group relative">
                <img
                  src={url}
                  alt={`Colection ${index + 1}`}
                  className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gold-dark/20 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                  <Instagram className="w-4 h-4 text-white" />
                </div>
              </div>
            ))}
          </div>
          <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest pt-2">
            STRICTLY NO PRINT RIGHTS INFRINGEMENT
          </p>
        </div>
      </div>

      {/* BOTTOM DISCLAIMER */}
      <div className="max-w-7xl mx-auto border-t border-zinc-900 pt-8 flex flex-col md:flex-row items-center justify-between text-[11px] text-zinc-500 font-mono uppercase">
        <p>
          © 2026 PALMS COUTURE LTD. ALL INTELLECTUAL SILHOUETTE BLUEPRINTS REGISTERED.
          {" "}|{" "}
          <button
            onClick={() => setIsLinkTreeOpen(true)}
            className="hover:text-gold-light text-gold-base cursor-pointer transition font-sans font-medium uppercase font-semibold text-[11px] tracking-wide inline-flex items-center gap-1.5"
            style={{ background: "none", border: "none", padding: 0 }}
          >
            Built by Makor Studio
          </button>
        </p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <span className="flex items-center gap-1 hover:text-gold-light cursor-pointer"><Heart className="w-3" /> Paris Haute Association</span>
          <span className="flex items-center gap-1 hover:text-gold-light cursor-pointer"><FileText className="w-3" /> Privacy Dossier</span>
          <span className="flex items-center gap-1 hover:text-gold-light cursor-pointer"><ShieldAlert className="w-3" /> Security Policy</span>
        </div>
      </div>

      {/* MAKOR STUDIO LINK TREE MODAL OVERLAY */}
      <AnimatePresence>
        {isLinkTreeOpen && (
          <div className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
            {/* Modal Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-full max-w-md bg-[#121212] border border-gold-base/30 rounded-xl p-8 shadow-2xl text-center space-y-6"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsLinkTreeOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-zinc-900 border border-zinc-800 hover:border-gold-base text-zinc-400 hover:text-white transition cursor-pointer"
                aria-label="Close Link Tree"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Header */}
              <div className="space-y-2">
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-tr from-gold-base/20 to-gold-light/20 flex items-center justify-center border border-gold-base/40 shadow-inner">
                  <Sparkles className="w-7 h-7 text-gold-light animate-pulse" />
                </div>
                <h3 className="font-serif text-2xl tracking-[0.1em] text-gold-light uppercase font-medium">MAKOR STUDIO</h3>
                <p className="text-zinc-400 text-xs leading-relaxed max-w-xs mx-auto font-sans">
                  Premium brand design, aesthetic micro-interactions, and bespoke full-stack applications.
                </p>
              </div>

              {/* Link Tree Buttons with text Makor on IG, TIKTOK or FB */}
              <div className="space-y-3.5 pt-2 font-sans">
                <a
                  href="https://www.instagram.com/makor.studio_?igsh=MTAxNjdjbGZ2aWRzMQ=="
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-6 rounded-lg bg-zinc-950 border border-zinc-850 hover:border-gold-base text-gold-light text-xs tracking-wider uppercase font-semibold hover:bg-gold-base hover:text-[#0A0A0A] transition duration-300 flex items-center justify-center gap-3 shadow-lg cursor-pointer"
                >
                  <Instagram className="w-4 h-4 shrink-0 text-gold-light hover:text-[#0A0A0A] transition" />
                  Text Makor on Instagram
                </a>
                
                <a
                  href="https://www.tiktok.com/@makor.studio_?_r=1&_t=ZN-976nKeDXuas"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-6 rounded-lg bg-zinc-950 border border-zinc-850 hover:border-gold-base text-gold-light text-xs tracking-wider uppercase font-semibold hover:bg-gold-base hover:text-[#0A0A0A] transition duration-300 flex items-center justify-center gap-3 shadow-lg cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 shrink-0 text-gold-light hover:text-[#0A0A0A] transition" />
                  Text Makor on TikTok
                </a>

                <a
                  href="https://www.facebook.com/makorhq"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-6 rounded-lg bg-zinc-950 border border-zinc-850 hover:border-gold-base text-gold-light text-xs tracking-wider uppercase font-semibold hover:bg-gold-base hover:text-[#0A0A0A] transition duration-300 flex items-center justify-center gap-3 shadow-lg cursor-pointer"
                >
                  <Facebook className="w-4 h-4 shrink-0 text-gold-light hover:text-[#0A0A0A] transition" />
                  Text Makor on Facebook
                </a>
              </div>

              {/* Footer */}
              <div className="text-[10px] text-zinc-500 font-mono uppercase tracking-[0.15em] pt-4 border-t border-zinc-900">
                Cooperating globally &bull; Accra &bull; London &bull; Paris
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </footer>
  );
}
