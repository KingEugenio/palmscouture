import { Sparkles, Menu, X, ShoppingCart, UserCheck } from "lucide-react";

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenAI: () => void;
}

export default function Navbar({ activeTab, setActiveTab, cartCount, onOpenCart, onOpenAI }: NavbarProps) {
  const navItems = [
    { id: "home", label: "Heritage Home" },
    { id: "about", label: "The Atelier Story" },
    { id: "fashion", label: "Haute Couture" },
    { id: "interior", label: "Sartorial Living Style" },
    { id: "services", label: "Service Sourcing" },
    { id: "portfolio", label: "Masonry Portfolios" },
    { id: "shop", label: "Bespoke Boutique" },
    { id: "magazine", label: "Editorial Journal" },
    { id: "admin", label: "Private Vault" }
  ];

  return (
    <nav className="sticky top-0 z-40 w-full bg-luxury-cream/95 backdrop-blur-md border-b border-luxury-gray-light py-4 px-6 md:px-12 flex justify-between items-center transition" id="palms-couture-main-navigation">
      {/* BRAND NAME LOGO */}
      <div
        onClick={() => setActiveTab("home")}
        className="cursor-pointer text-center group"
      >
        <span className="font-serif text-lg md:text-2xl tracking-[0.25em] font-medium uppercase transition text-luxury-black group-hover:text-gold-dark">
          PALMS COUTURE
        </span>
        <span className="block text-[8px] uppercase tracking-[0.4em] font-mono text-zinc-500 font-medium group-hover:text-gold-base transition leading-none">
          Atelier & Casa Sourcing Haus
        </span>
      </div>

      {/* DESKTOP DESIGNS LINKS */}
      <div className="hidden lg:flex items-center gap-6 xl:gap-8">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`text-[11px] font-sans uppercase tracking-widest font-semibold pb-1 relative transition shrink-0 cursor-pointer ${
              activeTab === item.id
                ? "text-gold-dark font-bold"
                : "text-luxury-black/75 hover:text-gold-base"
            }`}
          >
            {item.label}
            {activeTab === item.id && (
              <span className="absolute bottom-0 left-[20%] right-[20%] h-[1.5px] bg-gold-dark"></span>
            )}
          </button>
        ))}
      </div>

      {/* QUICK ACCESS CONTROLS (CART, BOOKING, AI CONCIERGE) */}
      <div className="flex items-center gap-3">
        {/* AI CONCIERGE ASSISTANT CTA */}
        <button
          onClick={onOpenAI}
          title="Consult AI Agent"
          className="p-2 border border-gold-base/50 text-gold-dark hover:border-gold-light bg-gold-dark/10 hover:bg-gold-dark/25 rounded transition cursor-pointer inline-flex items-center gap-1.5"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold-light animate-pulse" />
          <span className="hidden xl:inline text-[9px] font-mono uppercase tracking-widest font-bold">Ask AI</span>
        </button>

        {/* SHOPPING CART ICON */}
        <button
          onClick={onOpenCart}
          className="relative p-2 text-luxury-black hover:text-gold-dark transition cursor-pointer"
          title="Open Boutique Cart"
        >
          <ShoppingCart className="w-4 h-4" />
          {cartCount > 0 && (
            <span className="absolute top-0 right-0 h-4 w-4 bg-gold-base text-luxury-black font-semibold font-mono text-[9px] flex items-center justify-center rounded-full leading-none scale-90">
              {cartCount}
            </span>
          )}
        </button>

        {/* BOOK CONSULTATION DIRECT BUTTON */}
        <button
          onClick={() => setActiveTab("booking")}
          className="hidden md:inline-block px-4 py-2 bg-luxury-black text-luxury-cream hover:bg-gold-base hover:text-luxury-black font-semibold font-mono text-[9px] uppercase tracking-widest transition cursor-pointer"
        >
          VET CONSULTATION
        </button>
      </div>
    </nav>
  );
}
