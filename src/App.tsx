import { useState, useEffect, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles, Check, Trash2, Heart, Search, Filter, Eye, ShoppingCart, UserCheck, Calendar, ArrowRight, BookOpen, Quote,
  Phone, Globe, Clock, Compass, ShieldCheck, CreditCard, ChevronRight, MessageSquare, Plus, Minus, HelpCircle, Loader2, X
} from "lucide-react";

import { Product, CollectionItem, BlogArticle, ServicePackage, Order } from "./types";
import { FASHION_PRODUCTS, INTERIOR_PRODUCTS, ALL_PRODUCTS, COLLECTIONS, BLOG_ARTICLES, SERVICE_PACKAGES, TESTIMONIALS } from "./data";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import BeforeAfterSlider from "./components/BeforeAfterSlider";
import BookingSection from "./components/BookingSection";
import AIChatConcierge from "./components/AIChatConcierge";
import AdminDashboard from "./components/AdminDashboard";

export default function App() {
  const [activeTab, setActiveTab] = useState<string>("home");

  // E-commerce cart state
  const [cartItems, setCartItems] = useState<Array<{ product: Product; quantity: number; selectedSize?: string }>>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>([]);
  
  // Shopping checkout state
  const [checkoutStep, setCheckoutStep] = useState<"cart" | "shipping" | "payment" | "success">("cart");
  const [recipientName, setRecipientName] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);
  const [latestOrderId, setLatestOrderId] = useState("");

  // Search & Filters state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubcategory, setSelectedSubcategory] = useState("All");
  const [selectedBrandCategory, setSelectedBrandCategory] = useState<"All" | "fashion" | "interior">("All");

  // Lightbox visual overview
  const [activeLightboxImage, setActiveLightboxImage] = useState<string | null>(null);

  // AI Assistant Chat open state
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);

  // FAQ Accordion toggles
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  // Scroll to top on tab transition
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeTab]);

  // Cart math
  const cartSubtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const couponDiscountSum = (cartSubtotal * discountPercent) / 100;
  const cartFinalTotal = Math.max(0, cartSubtotal - couponDiscountSum);

  const toggleWishlist = (id: string) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddToCart = (product: Product, size?: string) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id && item.selectedSize === size);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && item.selectedSize === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1, selectedSize: size }];
    });
    // Open cart for beautiful quick visual confirmation
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId: string, size: string | undefined, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.product.id === productId && item.selectedSize === size) {
            return { ...item, quantity: Math.max(0, item.quantity + delta) };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleApplyPromo = () => {
    if (couponCode.toUpperCase() === "COUTURE10") {
      setDiscountPercent(10);
      alert("Promo Applied: 10% Discount registered successfully!");
    } else {
      alert("Invalid Code. Use 'COUTURE10' for a 10% boutique discount.");
    }
  };

  const handlePlaceOrder = async (e: FormEvent) => {
    e.preventDefault();
    if (!recipientName || !recipientEmail || !shippingAddress) {
      alert("Please complete shipment credentials.");
      return;
    }

    const payload = {
      customerName: recipientName,
      customerEmail: recipientEmail,
      items: cartItems,
      totalAmount: cartFinalTotal,
      shippingAddress,
      promoCode: discountPercent > 0 ? "COUTURE10" : null
    };

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await response.json();
      if (response.ok) {
        setLatestOrderId(data.order.id);
        setCheckoutStep("success");
        setCartItems([]); // clear cart
      } else {
        alert(data.error || "Order failed.");
      }
    } catch (err) {
      console.error(err);
      alert("Order failed during network registration.");
    }
  };

  // Blog comment submission
  const [blogData, setBlogData] = useState<BlogArticle[]>(BLOG_ARTICLES);
  const [newCommentName, setNewCommentName] = useState("");
  const [newCommentText, setNewCommentText] = useState("");
  const [commentOnArticleId, setCommentOnArticleId] = useState<string | null>(null);

  const handlePostComment = (articleId: string) => {
    if (!newCommentName.trim() || !newCommentText.trim()) return;

    setBlogData((prev) =>
      prev.map((art) => {
        if (art.id === articleId) {
          return {
            ...art,
            comments: [
              ...art.comments,
              {
                id: "comm_" + Math.random().toString(36).substr(2, 9),
                author: newCommentName,
                content: newCommentText,
                date: new Date().toISOString().split("T")[0]
              }
            ]
          };
        }
        return art;
      })
    );

    setNewCommentName("");
    setNewCommentText("");
    setCommentOnArticleId(null);
    alert("Thank you! Your editorial comment is registered.");
  };

  // Master visual items variables
  const filteredProducts = ALL_PRODUCTS.filter((prod) => {
    const matchesSearch = prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          prod.subcategory.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          prod.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesBrand = selectedBrandCategory === "All" ? true : prod.category === selectedBrandCategory;
    const matchesSub = selectedSubcategory === "All" ? true : prod.subcategory === selectedSubcategory;

    return matchesSearch && matchesBrand && matchesSub;
  });

  // Get list of unique subcategories for drop-down menu filters
  const availableSubcategories = ["All", ...Array.from(new Set(ALL_PRODUCTS.map((p) => p.subcategory)))];

  const faqs = [
    {
      q: "Are the fashion couture collections and interior space concepts designable together?",
      a: "Yes. Palms Couture operates as a dual-synthesis house. Co-directors Amara Palmer and Julian Palmer unify your spatial drapes, upholstery textures, and wardrobe tailoring lines to reflect the same aesthetic vision."
    },
    {
      q: "Where does Palms Couture source its marbles and fabrics?",
      a: "Our exquisite Calacatta Viola block units are hand-selected directly at natural stone quarries in Tuscany, Italy. Similarly, our silks and wool cashmeres are developed securely with historical mills in Como and Biella."
    },
    {
      q: "Can I book a consultation if I'm residing outside the UK?",
      a: "Absolutely. We offer sartorial video streaming consults. Swatches, CAD diagrams, and custom measurements can be coordinated securely worldwide prior to final physical fabrication."
    },
    {
      q: "What is the return or tailoring policy on custom boutique orders?",
      a: "Our luxury furniture coffee tables and haute couture garments are made to order. Custom gowns feature multiple intermediate fitting processes, and as a result, are non-refundable. Catalog accessories feature a 14-day return frame."
    }
  ];

  return (
    <div className="min-h-screen bg-luxury-cream text-luxury-black font-sans selection:bg-gold-light/40 relative">
      
      {/* SOLID ARCHITECTURAL GRID OVERLAYS (Artistic Silhouette Guidelines) */}
      <div className="absolute top-0 left-0 w-full h-[500%] opacity-[0.04] pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[1px] h-full bg-[#D4AF37]"></div>
        <div className="absolute top-0 left-2/4 w-[1px] h-full bg-[#D4AF37]"></div>
        <div className="absolute top-0 left-3/4 w-[1px] h-full bg-[#D4AF37]"></div>
      </div>

      {/* ROTATED ARTISTIC DECORATIVE TEXT */}
      <div className="fixed top-[45%] right-[-65px] rotate-90 text-[10px] sm:text-[11px] font-sans uppercase tracking-[1em] text-[#A69D91]/20 pointer-events-none z-30 select-none hidden xl:block">
        SOPHISTICATION · PERFORMANCE · LEGACY
      </div>

      {/* 1. TOP ELEGANT NAVBAR */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onOpenCart={() => { setIsCartOpen(true); setCheckoutStep("cart"); }}
        onOpenAI={() => setIsAIChatOpen(true)}
      />

      {/* 2. CHAT CONCIERGE FIXED FLOAT MODAL */}
      <div className="fixed bottom-6 right-6 z-50 pointer-events-none">
        <AnimatePresence>
          {isAIChatOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 30 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="pointer-events-auto"
            >
              <AIChatConcierge onClose={() => setIsAIChatOpen(false)} />
            </motion.div>
          )}
        </AnimatePresence>

        {!isAIChatOpen && (
          <button
            onClick={() => setIsAIChatOpen(true)}
            className="pointer-events-auto flex items-center gap-2 bg-luxury-black hover:bg-gold-dark text-gold-light p-3.5 px-5 rounded-full shadow-2xl transition duration-300 transform hover:scale-105 border border-gold-base/50 cursor-pointer"
            id="floating-ai-advisor-trigger"
          >
            <Sparkles className="w-5 h-5 text-gold-light animate-spin [animation-duration:8s]" />
            <span className="font-mono text-xs uppercase tracking-widest font-bold font-semibold">Consult AI Concierge</span>
          </button>
        )}
      </div>

      {/* 3. CORE MULTIPAGE RENDERING */}
      <main className="pb-16" id="palms-couture-main-tab-renderer">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
          >
            
            {/* ==================== HOME PAGE TAB ==================== */}
            {activeTab === "home" && (
              <div className="space-y-16 animate-soft-fade">
                
                {/* Fullscreen Editorial Hero */}
                <section className="relative w-full h-[85vh] bg-luxury-black flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 opacity-40 mix-blend-luminosity">
                    <img
                      src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1600"
                      alt="Luxurious Interior Backdrop"
                      className="w-full h-full object-cover scale-102 transition duration-1000"
                    />
                  </div>
                  {/* Subtle vignette gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-black to-transparent"></div>

                  <div className="relative text-center px-6 max-w-4xl space-y-6 z-10">
                    <span className="font-mono text-gold-light uppercase tracking-[0.4em] text-[10px] block md:text-xs">
                      Atelier & Spatial Architecture Design
                    </span>
                    <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-light text-white tracking-normal leading-tight">
                      Synthesizing Silhouette <br /> <span className="italic font-normal text-gold-light">With Shelter</span>
                    </h1>
                    <p className="text-zinc-300 text-sm md:text-base font-sans max-w-2xl mx-auto font-light leading-relaxed">
                      A celebration of structural lines, fine cashmeres, and Plum-veined Calacatta marble blocks. High-fashion couture meets architectural interior wonders.
                    </p>
                    <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                      <button
                        onClick={() => setActiveTab("booking")}
                        className="w-full sm:w-auto px-8 py-3.5 bg-gold-base text-luxury-black font-semibold font-mono text-[10px] tracking-widest uppercase hover:bg-gold-light transition cursor-pointer"
                      >
                        Vet Your Design Consult
                      </button>
                      <button
                        onClick={() => setActiveTab("portfolio")}
                        className="w-full sm:w-auto px-8 py-3.5 border border-white text-white font-semibold font-mono text-[10px] tracking-widest uppercase hover:bg-white hover:text-luxury-black transition cursor-pointer"
                      >
                        Explore Curated Portfolios
                      </button>
                    </div>
                  </div>
                </section>

                {/* Brand Statement block */}
                <section className="max-w-4xl mx-auto px-6 text-center space-y-4 pt-8">
                  <span className="text-xs tracking-widest uppercase text-gold-dark font-mono font-bold">The Dual Manifesto</span>
                  <h2 className="font-serif text-3xl md:text-4xl text-luxury-black font-medium tracking-tight">
                    "A garment is a moveable cocoon; a room is a stationary drape."
                  </h2>
                  <p className="text-xs text-zinc-500 font-mono tracking-widest uppercase">- Amara & Julian Palmer</p>
                  <p className="text-zinc-650 text-sm leading-relaxed max-w-2xl mx-auto pt-2">
                    We reject the flat plastic lines of industrial minimalism. Palms Couture coordinates hand-drafted clothing patterns with custom fluted wooden panels and natural limestone fixtures to construct a harmonious way of being.
                  </p>
                </section>

                {/* Monumental Typographic Exhibit Block (Artistic Flair Signature) */}
                <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-center py-16 border-t border-b border-luxury-gray-dark relative bg-luxury-charcoal/30 rounded backdrop-blur-sm">
                  <div className="md:col-span-7 overflow-hidden">
                    <div className="text-[6rem] sm:text-[9rem] md:text-[11rem] leading-[0.8] tracking-tighter text-gold-base/90 font-serif font-light uppercase select-none">
                      EST.<br/>MMXIX
                    </div>
                  </div>
                  <div className="md:col-span-5 space-y-5">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] uppercase tracking-[0.4em] text-gold-base font-mono font-bold">Atelier Establishment</span>
                      <span className="inline-block w-8 h-[1px] bg-gold-base"></span>
                    </div>
                    <h3 className="font-serif text-3xl md:text-4xl text-white font-light tracking-tight leading-tight">The Convergence of Silhouette & Space</h3>
                    <p className="font-sans text-xs leading-loose text-[#A69D91] uppercase tracking-[0.2em]">
                      A convergence of high-fashion tailoring and architectural precision. Sourcing unique Italian marbles alongside elite French silks to redefine the boundaries of human touch and shelter.
                    </p>
                    <div className="pt-2 flex justify-between items-baseline border-t border-zinc-800">
                      <span className="text-[3rem] font-serif italic text-gold-base font-light">01</span>
                      <span className="font-sans text-[10px] text-[#A69D91] uppercase tracking-widest border-b border-[#D4AF37] pb-1">Current Residence Exhibit</span>
                    </div>
                  </div>
                </section>

                {/* Dual Featured Categories Cards */}
                <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                  
                  {/* Left Column: Haute Couture */}
                  <div className="group overflow-hidden border border-luxury-gray-light bg-white p-6 md:p-8 space-y-4 hover:border-gold-base/35 transition">
                    <div className="relative aspect-[3/4] overflow-hidden rounded">
                      <img
                        src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800"
                        alt="Fashion Collection Cover"
                        className="w-full h-full object-cover transition duration-700 group-hover:scale-103"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] text-gold-dark font-mono uppercase tracking-widest block font-bold">Amara Palmer Atelier</span>
                      <h3 className="font-serif text-2xl text-luxury-black font-medium tracking-tight mt-1">Haute Couture Garment Architecture</h3>
                      <p className="text-xs text-zinc-650 leading-relaxed mt-2">
                        Double-faced Italian cashmere outer capes, silk habotai corset jackets, and billowing organza bishop sleeves contoured to geometric human motion.
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveTab("fashion")}
                      className="inline-flex items-center gap-2 text-xs font-mono font-bold text-gold-dark hover:text-gold-light transition uppercase tracking-widest pt-2 cursor-pointer"
                    >
                      Browse Lookbooks <ArrowRight className="w-3" />
                    </button>
                  </div>

                  {/* Right Column: Sartorial Living */}
                  <div className="group overflow-hidden border border-luxury-gray-light bg-white p-6 md:p-8 space-y-4 hover:border-gold-base/35 transition">
                    <div className="relative aspect-[3/4] overflow-hidden rounded">
                      <img
                        src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800"
                        alt="Interior Project Cover"
                        className="w-full h-full object-cover transition duration-700 group-hover:scale-103"
                      />
                    </div>
                    <div>
                      <span className="text-[10px] text-gold-dark font-mono uppercase tracking-widest block font-bold">Julian Palmer Casa</span>
                      <h3 className="font-serif text-2xl text-luxury-black font-medium tracking-tight mt-1">Sartorial Space & Natural Stone</h3>
                      <p className="text-xs text-zinc-650 leading-relaxed mt-2">
                        Residential transformations featuring Calacatta Viola slab entries, fluted FSC walnut cabinetry, textured linen wall hangings, and bespoke cozy bouclé loungers.
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveTab("interior")}
                      className="inline-flex items-center gap-2 text-xs font-mono font-bold text-gold-dark hover:text-gold-light transition uppercase tracking-widest pt-2 cursor-pointer"
                    >
                      Examine Showroom Interiors <ArrowRight className="w-3" />
                    </button>
                  </div>
                </section>

                {/* Interactive Slider Showcase */}
                <section className="bg-luxury-black py-12 text-white">
                  <div className="max-w-4xl mx-auto px-6">
                    <BeforeAfterSlider
                      beforeImage="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800"
                      afterImage="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800"
                      title="The Cotswolds Living Room Restoration"
                    />
                  </div>
                </section>

                {/* Client Testimonials */}
                <section className="max-w-7xl mx-auto px-6 py-8">
                  <div className="text-center mb-10">
                    <span className="text-xs uppercase tracking-widest text-gold-dark font-mono font-bold block mb-2">Honored Patrons</span>
                    <h3 className="font-serif text-3xl text-luxury-black">Refined Testimonials</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {TESTIMONIALS.map((test) => (
                      <div key={test.id} className="bg-white border border-luxury-gray-light p-6 rounded space-y-4 hover:border-gold-base/20 transition relative">
                        <Quote className="absolute right-6 top-6 w-8 h-8 text-gold-light/20" />
                        <p className="text-xs text-zinc-600 leading-relaxed italic">
                          "{test.text}"
                        </p>
                        <div className="flex items-center gap-3">
                          <img
                            src={test.image}
                            alt={test.name}
                            className="w-10 h-10 object-cover rounded-full border border-gold-base/50"
                          />
                          <div>
                            <h4 className="font-serif text-xs text-luxury-black font-semibold uppercase">{test.name}</h4>
                            <p className="text-[9px] text-zinc-400 font-mono tracking-wider">{test.role}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

              </div>
            )}

            {/* ==================== ABOUT PAGE TAB ==================== */}
            {activeTab === "about" && (
              <div className="max-w-5xl mx-auto px-6 py-12 space-y-12 animate-soft-fade">
                
                {/* Founders Row with High Editorial Photo */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                  <div className="space-y-4">
                    <span className="text-xs uppercase tracking-widest text-gold-dark font-mono font-bold">The Principals</span>
                    <h2 className="font-serif text-4xl text-luxury-black tracking-tight leading-tight">
                      Amara Palmer <br />& Julian Palmer
                    </h2>
                    <p className="text-xs text-zinc-500 font-mono uppercase tracking-widest">Atelier Directors & Life Partners</p>
                    <p className="text-xs text-zinc-600 leading-relaxed">
                      Founded in 2018 in Mayfair, London, Palms Couture was born out of a unified aesthetic vision. Having met at the Royal College of Art—Amara studying fashion silhouette form and Julian studying spatial architecture—they realized their fields shared the identical language of lines, volume, gravity, and touch.
                    </p>
                    <p className="text-xs text-zinc-650 leading-relaxed">
                      Amara directs the bespoke tailoring division, drafting templates that follow human musculature and flow. Julian oversees the architectural stone workshop, sourcing travertine blocks and overseeing Cotswolds interior designs. Together, their dual collaborations deliver complete aesthetic synchronization.
                    </p>
                  </div>
                  <div className="rounded overflow-hidden border border-luxury-gray-light shadow-xl group">
                    <img
                      src="https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&q=80&w=800"
                      alt="Atelier workspace craft"
                      className="w-full h-[400px] object-cover filter grayscale hover:grayscale-0 transition duration-700"
                    />
                  </div>
                </div>

                {/* Core Design Philosophy */}
                <div className="bg-luxury-charcoal text-white p-8 md:p-12 border border-gold-dark/30 rounded text-center space-y-4">
                  <span className="text-xs uppercase tracking-widest text-gold-light font-mono font-boldblock">Our Sourcing Creed</span>
                  <h3 className="font-serif text-2xl text-gold-light">Truth in Materials</h3>
                  <p className="text-xs text-luxury-gray-light max-w-2xl mx-auto leading-relaxed">
                    We operate under the absolute sovereignty of honest materials. Synthetic polyester drapes, plastic wood veneer, and printed marble laminates have no entry in our workshops. We champion natural Mulberry silk yarn, heavy Belgian cotton bouclé, untreated travertine slabs, and ethically harvested Welsh oak. The textures breathe; the stone gains a quiet, sophisticated patina over the decades.
                  </p>
                </div>

                {/* Visual Timeline Accordion */}
                <div className="space-y-4">
                  <h3 className="font-serif text-2xl text-center text-luxury-black">Our Historical Benchmarks</h3>
                  <div className="space-y-2 border-t border-luxury-gray-light pt-4">
                    {[
                      { year: "2018", title: "RCA Graduation & Mayfair Boutique Startup", desc: "Initially launching as a small atelier suite in Mayfair, performing direct-to-fitting personal gowns for high-society weddings." },
                      { year: "2021", title: "The Royal Horticultural Society Pavilion Contract", desc: "Julian designed the bespoke limestone structures while Amara fitted raw-silk garden ensembles, launching the house to global renown." },
                      { year: "2024", title: "Cotswolds Stone Atelier Sourcing Suite Opened", desc: "Acquired a historic quarry warehouse in Gloucestershire, housing massive blocks of Italian Calacatta for custom residential crafting." },
                      { year: "2026", title: "The Palms Signature Imperial Guild Launch", desc: "Establishing the VIP imperial concierge package, synthesizing personal dynamic wardrobes together with residential architecture." }
                    ].map((step, idx) => (
                      <div key={idx} className="flex gap-4 p-4 hover:bg-white border border-transparent hover:border-luxury-gray-light rounded transition">
                        <span className="font-mono text-gold-dark font-bold text-sm tracking-wider shrink-0">{step.year}</span>
                        <div>
                          <h4 className="font-serif text-sm font-semibold uppercase text-luxury-black">{step.title}</h4>
                          <p className="text-xs text-zinc-650 leading-relaxed mt-1">{step.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* ==================== FASHION DESIGN GALLERY ==================== */}
            {activeTab === "fashion" && (
              <div className="max-w-7xl mx-auto px-6 py-12 space-y-12 animate-soft-fade">
                
                {/* Intro Headers */}
                <div className="text-center max-w-2xl mx-auto space-y-2">
                  <span className="text-xs uppercase tracking-widest text-gold-dark font-mono font-bold block">Palms Atelier</span>
                  <h2 className="font-serif text-4xl text-luxury-black">The Sartorial Silence Edit</h2>
                  <p className="text-xs text-zinc-505 font-mono uppercase tracking-widest">Autumn / Winter Haute Couture Runway</p>
                </div>

                {/* Collection Highlight Columns */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                  {COLLECTIONS.filter(c => c.category === "fashion").map((col) => (
                    <div key={col.id} className="bg-white border border-luxury-gray-light rounded p-6 space-y-4 hover:border-gold-base/20 transition group">
                      <div className="relative h-[450px] overflow-hidden rounded">
                        <img
                          src={col.image}
                          alt={col.title}
                          className="w-full h-full object-cover transition duration-700 group-hover:scale-103"
                        />
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-[10px] uppercase font-mono text-zinc-500">
                          <span>{col.season}</span>
                          <span>Year {col.year}</span>
                        </div>
                        <h3 className="font-serif text-2xl text-luxury-black font-medium">{col.title}</h3>
                        <p className="text-xs text-zinc-600 leading-relaxed">
                          {col.description}
                        </p>
                        <div className="flex flex-wrap gap-2 pt-2">
                          {col.specs?.map((spec, i) => (
                            <span key={i} className="px-2 py-0.5 bg-luxury-cream text-gold-dark font-mono text-[9px] tracking-wider uppercase border border-gold-base/20 rounded">
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick Fashion Shopping Action CTA Banner */}
                <div className="p-8 md:p-12 bg-luxury-charcoal text-white rounded text-center space-y-4">
                  <h3 className="font-serif text-2xl text-gold-light">Experience the Atelier Personally</h3>
                  <p className="text-xs text-luxury-gray-light max-w-xl mx-auto leading-relaxed">
                    Custom evening gowns, double-breasted blazers, and organza bishop blouses can be acquired dynamically inside our curated boutique or scheduled for fully personal tailor fittings.
                  </p>
                  <button
                    onClick={() => setActiveTab("shop")}
                    className="px-6 py-2 bg-gold-base hover:bg-gold-light text-luxury-black font-semibold font-mono text-[10px] tracking-widest uppercase transition inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <ShoppingCart className="w-3" /> Shop Couture Stock Accessories
                  </button>
                </div>

              </div>
            )}

            {/* ==================== INTERIOR DESIGN GALLERY ==================== */}
            {activeTab === "interior" && (
              <div className="max-w-7xl mx-auto px-6 py-12 space-y-12 animate-soft-fade">
                
                {/* Intro Headers */}
                <div className="text-center max-w-2xl mx-auto space-y-2">
                  <span className="text-xs uppercase tracking-widest text-gold-dark font-mono font-bold block">Palms Casa</span>
                  <h2 className="font-serif text-4xl text-luxury-black">Sartorial Space Renovations</h2>
                  <p className="text-xs text-zinc-505 font-mono uppercase tracking-widest">Italian Travertine & Fluted Walnut Portfolio</p>
                </div>

                {/* Before After Row Sliders */}
                <div className="space-y-16">
                  {COLLECTIONS.filter(c => c.category === "interior").map((proj, idx) => (
                    <div key={proj.id} className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                      
                      {/* Left: Info Details Column */}
                      <div className="lg:col-span-4 space-y-4">
                        <span className="font-mono text-gold-dark font-semibold text-[10px] uppercase tracking-widest">
                          Project Milestone Year {proj.year}
                        </span>
                        <h3 className="font-serif text-3xl text-luxury-black font-medium leading-tight">{proj.title}</h3>
                        <p className="text-xs text-zinc-650 leading-relaxed">
                          {proj.description}
                        </p>

                        <div className="space-y-2 pt-2">
                          <h4 className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Concept Blueprint Specs:</h4>
                          <ul className="text-xs text-zinc-605 space-y-1.5 list-disc pl-4 font-light">
                            {proj.specs?.map((spec, i) => (
                              <li key={i}>{spec}</li>
                            ))}
                          </ul>
                        </div>

                        <button
                          onClick={() => setActiveTab("booking")}
                          className="px-5 py-2 border border-luxury-black hover:border-gold-base text-luxury-black hover:text-gold-dark transition font-mono text-[10px] uppercase font-bold tracking-widest inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          Request Similar Spatial Concept <ChevronRight className="w-3" />
                        </button>
                      </div>

                      {/* Right: The Interactive slider */}
                      <div className="lg:col-span-8">
                        {proj.beforeImage && proj.afterImage && (
                          <BeforeAfterSlider
                            beforeImage={proj.beforeImage}
                            afterImage={proj.afterImage}
                            title={proj.title}
                          />
                        )}
                      </div>

                    </div>
                  ))}
                </div>

              </div>
            )}

            {/* ==================== SERVICES PAGE TAB ==================== */}
            {activeTab === "services" && (
              <div className="max-w-6xl mx-auto px-6 py-12 space-y-16 animate-soft-fade">
                
                {/* Intro Headers */}
                <div className="text-center max-w-2xl mx-auto space-y-2">
                  <span className="text-xs uppercase tracking-widest text-gold-dark font-mono font-bold block">The Vetting Ledger</span>
                  <h2 className="font-serif text-4xl text-luxury-black">Sourcing Packages & Imperial Systems</h2>
                  <p className="text-xs text-zinc-505 font-mono uppercase tracking-widest">Bespoke Couture & Architectural Consulting</p>
                </div>

                {/* Pricing packages matrix cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {SERVICE_PACKAGES.map((pkg) => (
                    <div
                      key={pkg.id}
                      className={`rounded p-6 md:p-8 space-y-6 relative border transition flex flex-col justify-between ${
                        pkg.category === "vip"
                          ? "bg-luxury-charcoal text-white border-gold-base shadow-2xl scale-102"
                          : "bg-white text-luxury-black border-luxury-gray-light hover:border-gold-base/20"
                      }`}
                    >
                      {pkg.category === "vip" && (
                        <span className="absolute top-4 right-4 bg-gold-dark/40 border border-gold-base text-gold-light font-mono text-[8px] uppercase tracking-widest px-2 py-0.5 rounded">
                          Highly Exclusive Selection
                        </span>
                      )}

                      <div className="space-y-4">
                        <div>
                          <span className="font-mono text-gold-dark text-[10px] uppercase font-bold tracking-widest">
                            {pkg.category.toUpperCase()} WORKGROUP
                          </span>
                          <h3 className="font-serif text-2xl font-medium tracking-tight mt-1">{pkg.title}</h3>
                          <span className="block font-mono text-zinc-500 text-[10px] uppercase tracking-wider mt-0.5">
                            {pkg.deliveryTime}
                          </span>
                        </div>

                        <div className="text-2xl font-serif font-semibold text-gold-light">
                          {pkg.price}
                        </div>

                        <p className={`text-xs leading-relaxed ${pkg.category === "vip" ? "text-zinc-300" : "text-zinc-600"}`}>
                          {pkg.description}
                        </p>

                        <div className="space-y-2.5 pt-3 border-t border-zinc-800/10 dark:border-zinc-200/10">
                          <span className="block font-mono text-[9px] uppercase text-zinc-400 tracking-widest font-bold">Standard Sourcing deliverables:</span>
                          {pkg.features.map((feat, i) => (
                            <div key={i} className="flex gap-2 items-start text-xs leading-relaxed">
                              <Check className="w-3.5 h-3.5 text-gold-base shrink-0 mt-0.5" />
                              <span className={pkg.category === "vip" ? "text-zinc-300" : "text-zinc-600"}>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-6">
                        <button
                          onClick={() => {
                            setActiveTab("booking");
                          }}
                          className={`w-full py-2.5 font-mono text-[10px] uppercase tracking-widest font-bold transition rounded cursor-pointer ${
                            pkg.category === "vip"
                              ? "bg-gold-base hover:bg-gold-light text-luxury-black"
                              : "bg-luxury-black hover:bg-gold-dark hover:text-white text-white"
                          }`}
                        >
                          Request Clearance Check
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* FAQ Accordions Section */}
                <div className="max-w-3xl mx-auto space-y-4 bg-white border border-luxury-gray-light p-6 md:p-8 rounded shadow-sm">
                  <h3 className="font-serif text-2xl text-center text-luxury-black mb-6">Concierge Vetting FAQs</h3>
                  <div className="divide-y divide-luxury-gray-light">
                    {faqs.map((faq, index) => (
                      <div key={index} className="py-4">
                        <button
                          onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                          className="w-full flex items-center justify-between text-left focus:outline-none group cursor-pointer"
                        >
                          <span className="font-serif text-sm font-medium text-luxury-black group-hover:text-gold-dark transition">{faq.q}</span>
                          <span className="text-gold-dark ml-4 shrink-0 font-bold">
                            {openFaqIndex === index ? "−" : "+"}
                          </span>
                        </button>
                        <AnimatePresence>
                          {openFaqIndex === index && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              <p className="text-xs text-zinc-650 leading-relaxed mt-3 pt-1 border-t border-dashed border-luxury-gray-light">
                                {faq.a}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* ==================== MASONRY PORTFOLIOS PAGE TAB ==================== */}
            {activeTab === "portfolio" && (
              <div className="max-w-7xl mx-auto px-6 py-12 space-y-12 animate-soft-fade">
                
                {/* Intro Headers */}
                <div className="text-center max-w-2xl mx-auto space-y-2">
                  <span className="text-xs uppercase tracking-widest text-gold-dark font-mono font-bold block">The Visual Ledger</span>
                  <h2 className="font-serif text-4xl text-luxury-black">Comprehensive Sourcing Gallery</h2>
                  <p className="text-xs text-zinc-505 font-mono uppercase tracking-widest">Masonry Layout Visualizer</p>
                </div>

                {/* Categories Bar */}
                <div className="flex flex-wrap justify-center gap-3">
                  {["All", "Couture Fashion", "Private Mansions", "Travertine Stones"].map((cat) => (
                    <button
                      key={cat}
                      className="px-4 py-1.5 border border-luxury-gray-light hover:border-gold-base bg-white text-xs uppercase tracking-wider font-mono transition rounded cursor-pointer"
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Stunning Masonry Grid Simulation */}
                <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6 pt-4">
                  {[
                    { title: "Gilded Corridor Structure", url: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=400", size: "h-[300px]" },
                    { title: "Mulberry Aurelia Silk Drapes", url: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=400", size: "h-[450px]" },
                    { title: "The Haussmann Bouclé Lounge", url: "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=400", size: "h-[300px]" },
                    { title: "Double Cashmere Cape Fold", url: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=400", size: "h-[450px]" },
                    { title: "Viola Marble Console Close", url: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=400", size: "h-[350px]" },
                    { title: "Alabaster Bishop Organza Bishop Line", url: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=400", size: "h-[300px]" }
                  ].map((img, i) => (
                    <div
                      key={i}
                      onClick={() => setActiveLightboxImage(img.url)}
                      className="break-inside-avoid relative group overflow-hidden border border-luxury-gray-light bg-white p-3 rounded hover:border-gold-base transition cursor-pointer shadow-sm"
                    >
                      <img
                        src={img.url}
                        alt={img.title}
                        className={`w-full ${img.size} object-cover rounded transition duration-700 group-hover:scale-102`}
                      />
                      <div className="absolute inset-0 bg-luxury-black/60 opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-5">
                        <span className="font-mono text-gold-light text-[9px] uppercase tracking-widest block mb-0.5">Palms Couture</span>
                        <h4 className="font-serif text-sm font-medium text-white">{img.title}</h4>
                        <span className="text-[10px] text-zinc-400 font-mono uppercase mt-1 leading-none flex items-center gap-1"><Eye className="w-3" /> Fullscreen Lightbox</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Fullscreen Lightbox Overlay Modal */}
                <AnimatePresence>
                  {activeLightboxImage && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onClick={() => setActiveLightboxImage(null)}
                      className="fixed inset-0 z-50 bg-luxury-black/95 flex items-center justify-center p-4 cursor-pointer"
                    >
                      <div className="relative max-w-3xl max-h-[85vh]">
                        <img
                          src={activeLightboxImage}
                          alt="Fullscreen preview"
                          className="max-w-full max-h-[80vh] object-contain rounded border border-gold-base/35 shadow-2xl"
                        />
                        <p className="text-center font-mono text-[10px] text-zinc-400 uppercase tracking-widest mt-3">Click anywhere to return to Masonry Portfolio</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

              </div>
            )}

            {/* ==================== BOUTIQUE SHOP PAGE TAB ==================== */}
            {activeTab === "shop" && (
              <div className="max-w-7xl mx-auto px-6 py-12 space-y-8 animate-soft-fade">
                
                {/* Intro Headers */}
                <div className="text-center max-w-2xl mx-auto space-y-2">
                  <span className="text-xs uppercase tracking-widest text-gold-dark font-mono font-bold block">The Boutique Stock</span>
                  <h2 className="font-serif text-4xl text-luxury-black">Sartorial Wardrobe & Accents</h2>
                  <p className="text-xs text-zinc-550 font-mono uppercase tracking-widest">Premium Catalog & Shopping Engine</p>
                </div>

                {/* SEARCH & FILTERS BAR */}
                <div className="bg-white border border-luxury-gray-light p-4 rounded shadow-sm flex flex-col md:flex-row items-center gap-4 justify-between">
                  <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
                    <span className="text-xs font-mono uppercase tracking-widest text-zinc-400 font-bold">Refine Catalog:</span>
                    
                    {/* Brand toggle */}
                    <div className="flex gap-1.5 border border-luxury-gray-light p-1 rounded bg-luxury-cream">
                      {["All", "fashion", "interior"].map((mode) => (
                        <button
                          key={mode}
                          onClick={() => setSelectedBrandCategory(mode as any)}
                          className={`px-3 py-1 text-[10px] uppercase tracking-wider font-mono rounded transition ${
                            selectedBrandCategory === mode
                              ? "bg-luxury-black text-white"
                              : "text-zinc-600 hover:text-luxury-black"
                          }`}
                        >
                          {mode === "fashion" ? "Couture Fashion" : mode === "interior" ? "Fine Interiors" : "Combined"}
                        </button>
                      ))}
                    </div>

                    {/* Subcategory select */}
                    <select
                      value={selectedSubcategory}
                      onChange={(e) => setSelectedSubcategory(e.target.value)}
                      className="text-xs font-mono uppercase bg-luxury-cream border border-luxury-gray-light px-3 py-1.5 rounded focus:outline-none"
                    >
                      {availableSubcategories.map((sub, i) => (
                        <option key={i} value={sub}>{sub === "All" ? "All Subcategories" : sub}</option>
                      ))}
                    </select>
                  </div>

                  {/* Search query box */}
                  <div className="relative w-full md:w-72">
                    <Search className="absolute left-3 top-2.5 w-4 h-4 text-zinc-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search gown, bouclé, Travertine..."
                      className="w-full bg-luxury-cream border border-luxury-gray-light pl-9 pr-4 py-2 text-xs rounded focus:outline-none focus:border-gold-base text-luxury-black"
                    />
                  </div>
                </div>

                {/* PRODUCTS LISTING */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
                  {filteredProducts.length === 0 ? (
                    <div className="col-span-full py-12 text-center text-zinc-400">
                      No boutique items match your selected filters. Please expand your query.
                    </div>
                  ) : (
                    filteredProducts.map((p) => (
                      <div
                        key={p.id}
                        className="bg-white border border-luxury-gray-light hover:border-gold-base/30 rounded p-4 flex flex-col justify-between transition group h-full shadow-sm"
                      >
                        <div className="space-y-3">
                          {/* Image box */}
                          <div className="relative aspect-square overflow-hidden rounded bg-luxury-cream">
                            {p.images[0] ? (
                              <img
                                src={p.images[0]}
                                alt={p.name}
                                className="w-full h-full object-cover transition duration-700 group-hover:scale-104"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center text-zinc-300 text-xs font-mono">No Image</div>
                            )}
                            
                            {/* Wishlist Heart */}
                            <button
                              onClick={() => toggleWishlist(p.id)}
                              className="absolute top-2.5 right-2.5 p-1.5 bg-white/90 hover:bg-white rounded-full transition shadow text-luxury-black hover:text-rose-600 cursor-pointer"
                            >
                              <Heart className={`w-3.5 h-3.5 ${wishlist.includes(p.id) ? "fill-rose-600 text-rose-600" : ""}`} />
                            </button>

                            {/* Stock Indicator banner */}
                            {!p.inStock && (
                              <span className="absolute bottom-2 left-2 bg-luxury-black/75 text-gold-light text-[9px] font-mono uppercase tracking-widest px-2 py-0.5 rounded">
                                Sourced Out of Stock
                              </span>
                            )}
                          </div>

                          {/* Info description */}
                          <div className="space-y-1">
                            <div className="flex justify-between items-center text-[9px] uppercase font-mono text-zinc-500 font-bold">
                              <span>{p.category === "fashion" ? "Couture Outfit" : "Interior Accent"}</span>
                              <span className="text-gold-dark">{p.subcategory}</span>
                            </div>
                            <h4 className="font-serif text-sm font-semibold text-luxury-black">{p.name}</h4>
                            <p className="text-[11px] text-zinc-650 leading-relaxed line-clamp-2">{p.description}</p>
                          </div>
                        </div>

                        <div className="pt-4 border-t border-luxury-gray-light mt-4 flex items-center justify-between">
                          <span className="font-serif font-bold text-luxury-black text-sm">${p.price.toLocaleString()}</span>
                          <button
                            onClick={() => handleAddToCart(p, p.sizes ? p.sizes[0] : undefined)}
                            disabled={!p.inStock}
                            className="px-3.5 py-1.5 bg-luxury-black disabled:bg-zinc-200 text-white disabled:text-zinc-500 hover:bg-gold-base hover:text-luxury-black font-semibold font-mono text-[9px] uppercase tracking-widest transition rounded cursor-pointer disabled:cursor-not-allowed"
                          >
                            {p.inStock ? "Add To Cart" : "Enquire Stock"}
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>

              </div>
            )}

            {/* ==================== JOURNAL / MAGAZINE PAGE TAB ==================== */}
            {activeTab === "magazine" && (
              <div className="max-w-4xl mx-auto px-6 py-12 space-y-16 animate-soft-fade">
                
                {/* Intro Headers */}
                <div className="text-center max-w-2xl mx-auto space-y-2">
                  <span className="text-xs uppercase tracking-widest text-gold-dark font-mono font-bold block">The Palazzo Journal</span>
                  <h2 className="font-serif text-4xl text-luxury-black">Refined Design Columns</h2>
                  <p className="text-xs text-zinc-505 font-mono uppercase tracking-widest">Aesthetic Integration Analyses</p>
                </div>

                {/* ARTICLES CHRONICLES */}
                <div className="space-y-12">
                  {blogData.map((art) => (
                    <article key={art.id} className="bg-white border border-luxury-gray-light p-6 md:p-8 rounded shadow-sm space-y-6">
                      
                      {/* Image header */}
                      <div className="relative h-[280px] md:h-[400px] overflow-hidden rounded bg-luxury-cream">
                        <img
                          src={art.image}
                          alt={art.title}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-4 left-4 bg-luxury-black text-gold-light font-mono text-[9px] uppercase tracking-widest px-3 py-1 rounded">
                          {art.category}
                        </span>
                      </div>

                      {/* Header details */}
                      <div className="space-y-2">
                        <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] uppercase font-mono text-zinc-500 font-bold">
                          <span>By Principal {art.author}</span>
                          <span>Published {art.date}</span>
                          <span>Estimated {art.readTime}</span>
                        </div>
                        <h3 className="font-serif text-3xl text-luxury-black font-medium leading-tight">{art.title}</h3>
                        <p className="text-sm text-zinc-500 italic">{art.excerpt}</p>
                      </div>

                      {/* Content block */}
                      <div className="text-xs leading-relaxed text-zinc-650 space-y-4 border-t border-luxury-gray-light pt-4 select-text">
                        {art.content.split("\n\n").map((para, i) => (
                          <p key={i} className="font-light">{para}</p>
                        ))}
                      </div>

                      {/* Tags list */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {art.tags.map((tag, i) => (
                          <span key={i} className="px-2 py-0.5 bg-luxury-cream text-gold-dark border border-gold-base/15 text-[9px] font-mono uppercase rounded tracking-wider">
                            #{tag}
                          </span>
                        ))}
                      </div>

                      {/* Comment Box Interface */}
                      <div className="border-t border-luxury-gray-light pt-6 space-y-4">
                        <h4 className="font-serif text-sm font-semibold uppercase text-luxury-black flex items-center gap-1.5">
                          <MessageSquare className="w-4 h-4 text-gold-dark" />
                          Patron Discussion Comments ({art.comments.length})
                        </h4>

                        {/* List out existing comments */}
                        {art.comments.length === 0 ? (
                          <p className="text-[11px] text-zinc-400 italic">Be the first honoring guest commenting on this editorial column.</p>
                        ) : (
                          <div className="space-y-3">
                            {art.comments.map((comm) => (
                              <div key={comm.id} className="bg-luxury-cream/60 border border-luxury-gray-light p-3 rounded text-xs gap-1 space-y-1">
                                <div className="flex justify-between items-center text-[10px] uppercase font-mono text-zinc-500 font-semibold">
                                  <span>{comm.author}</span>
                                  <span>{comm.date}</span>
                                </div>
                                <p className="text-zinc-650 italic font-light">"{comm.content}"</p>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Post dynamic comment toggle */}
                        {commentOnArticleId === art.id ? (
                          <div className="bg-luxury-cream border border-gold-base/15 p-4 rounded space-y-3 animate-soft-fade">
                            <span className="block text-[10px] uppercase tracking-widest font-mono text-gold-dark font-bold font-semibold">Submit Editorial Comments</span>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                              <input
                                type="text"
                                value={newCommentName}
                                onChange={(e) => setNewCommentName(e.target.value)}
                                placeholder="Your Name or House Portfolio"
                                className="w-full bg-white border border-luxury-gray-light px-3 py-1.5 text-xs rounded focus:outline-none text-luxury-black"
                              />
                            </div>
                            <textarea
                              value={newCommentText}
                              onChange={(e) => setNewCommentText(e.target.value)}
                              placeholder="Review column arguments, or state spatial questions..."
                              rows={2}
                              className="w-full bg-white border border-luxury-gray-light p-3 text-xs rounded focus:outline-none text-luxury-black"
                            />
                            <div className="flex gap-2">
                              <button
                                onClick={() => handlePostComment(art.id)}
                                className="px-4 py-1.5 bg-luxury-black text-white hover:bg-gold-base hover:text-luxury-black font-semibold font-mono text-[9px] uppercase tracking-widest rounded transition cursor-pointer"
                              >
                                Post Column Review
                              </button>
                              <button
                                onClick={() => setCommentOnArticleId(null)}
                                className="px-4 py-1.5 border border-zinc-300 hover:border-zinc-400 text-zinc-500 text-[9px] font-mono uppercase rounded transition cursor-pointer"
                              >
                                Collapse Board
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="text-right">
                            <button
                              onClick={() => setCommentOnArticleId(art.id)}
                              className="text-xs font-mono font-bold text-gold-dark hover:text-gold-light uppercase tracking-widest transition cursor-pointer inline-flex items-center gap-1.5"
                            >
                              Leave Discussion Comment <ArrowRight className="w-3" />
                            </button>
                          </div>
                        )}

                      </div>

                    </article>
                  ))}
                </div>

              </div>
            )}

            {/* ==================== DIRECT VETTING ACTIONS TAB ==================== */}
            {activeTab === "booking" && (
              <div className="max-w-4xl mx-auto px-6 py-12 space-y-6 animate-soft-fade">
                <BookingSection />
              </div>
            )}

            {/* ==================== VAULT ADMIN PANEL ==================== */}
            {activeTab === "admin" && (
              <div className="max-w-6xl mx-auto px-6 py-12 space-y-6 animate-soft-fade">
                <AdminDashboard />
              </div>
            )}

          </motion.div>
        </AnimatePresence>
      </main>

      {/* 4. OVERLAYS: THE SHOPPING CART PANEL */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 overflow-hidden" id="boutique-shopping-cart-drawer">
            {/* Dark background drop */}
            <div
              className="absolute inset-0 bg-luxury-black/70 backdrop-blur-sm"
              onClick={() => setIsCartOpen(false)}
            />

            <div className="absolute inset-y-0 right-0 max-w-md w-full bg-white shadow-2xl flex flex-col justify-between overflow-hidden">
              <div>
                {/* Header bar */}
                <div className="flex items-center justify-between px-5 py-4 bg-luxury-black text-white shrink-0">
                  <h3 className="font-serif text-lg text-gold-light uppercase tracking-widest">Boutique Sourcing Cart</h3>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="p-1 hover:bg-zinc-800 rounded text-zinc-400 hover:text-white transition cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* STEPS IN THE CHECKOUT SHEET */}
                <div className="bg-luxury-cream border-b border-luxury-gray-light py-2 px-5 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-zinc-500">
                  <button
                    onClick={() => cartItems.length > 0 && setCheckoutStep("cart")}
                    className={checkoutStep === "cart" ? "text-gold-dark font-bold" : ""}
                  >
                    1. Items Pack
                  </button>
                  <ChevronRight className="w-3" />
                  <button
                    onClick={() => cartItems.length > 0 && setCheckoutStep("shipping")}
                    className={checkoutStep === "shipping" ? "text-gold-dark font-bold" : ""}
                    disabled={cartItems.length === 0}
                  >
                    2. Delivery Address
                  </button>
                  <ChevronRight className="w-3" />
                  <button
                    onClick={() => recipientName && shippingAddress && setCheckoutStep("payment")}
                    className={checkoutStep === "payment" ? "text-gold-dark font-bold" : ""}
                    disabled={!recipientName || !shippingAddress}
                  >
                    3. Private Stripe
                  </button>
                </div>

                {/* STEP DETAILS CHRONICLES */}
                <div className="p-5 overflow-y-auto max-h-[50vh] space-y-4">
                  
                  {/* STEP 1: ITEM CART OVERVIEW */}
                  {checkoutStep === "cart" && (
                    <div className="space-y-4">
                      {cartItems.length === 0 ? (
                        <div className="py-12 text-center text-zinc-400 text-xs font-mono uppercase tracking-widest space-y-2">
                          <ShoppingCart className="w-8 h-8 mx-auto text-zinc-300" />
                          <p>Boutique Cart is Empty</p>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {cartItems.map((item, i) => (
                            <div key={i} className="flex gap-4 p-3 bg-luxury-cream border border-luxury-gray-light rounded text-xs items-start">
                              <img
                                src={item.product.images[0]}
                                alt={item.product.name}
                                className="w-12 h-12 object-cover rounded border border-luxury-gray-light bg-white"
                              />
                              <div className="flex-1 space-y-0.5">
                                <h4 className="font-serif font-semibold text-luxury-black">{item.product.name}</h4>
                                <div className="flex gap-2 text-[10px] font-mono text-zinc-405 uppercase font-bold text-gold-dark">
                                  <span>{item.product.subcategory}</span>
                                  {item.selectedSize && <span>Size {item.selectedSize}</span>}
                                </div>
                                <div className="text-zinc-650 font-bold">${item.product.price.toLocaleString()}</div>
                              </div>

                              <div className="flex flex-col items-end gap-2">
                                <div className="flex items-center gap-1.5 border border-luxury-gray-light rounded bg-white p-0.5">
                                  <button
                                    onClick={() => handleUpdateQuantity(item.product.id, item.selectedSize, -1)}
                                    className="p-1 hover:text-gold-dark"
                                  >
                                    <Minus className="w-2.5 h-2.5" />
                                  </button>
                                  <span className="font-mono text-[10px] px-1 font-semibold text-luxury-black">{item.quantity}</span>
                                  <button
                                    onClick={() => handleUpdateQuantity(item.product.id, item.selectedSize, 1)}
                                    className="p-1 hover:text-gold-dark"
                                  >
                                    <Plus className="w-2.5 h-2.5" />
                                  </button>
                                </div>
                                <button
                                  onClick={() => handleUpdateQuantity(item.product.id, item.selectedSize, -item.quantity)}
                                  className="text-zinc-400 hover:text-red-500 transition cursor-pointer"
                                  title="Remove item"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* STEP 2: SHIPPING DETAILS */}
                  {checkoutStep === "shipping" && (
                    <div className="space-y-4 animate-soft-fade">
                      <span className="block text-xs uppercase tracking-widest font-mono text-gold-dark font-bold font-semibold">Delivery Coordinates</span>
                      
                      <div className="space-y-3">
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-mono text-zinc-400">Recipient Name *</label>
                          <input
                            type="text"
                            required
                            value={recipientName}
                            onChange={(e) => setRecipientName(e.target.value)}
                            placeholder="Lady Jacqueline de Valois"
                            className="w-full bg-luxury-cream border border-luxury-gray-light px-3 py-2 text-xs rounded text-luxury-black focus:outline-none focus:border-gold-base"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-mono text-zinc-400">Recipient Email *</label>
                          <input
                            type="email"
                            required
                            value={recipientEmail}
                            onChange={(e) => setRecipientEmail(e.target.value)}
                            placeholder="jacqueline@valois.fr"
                            className="w-full bg-luxury-cream border border-luxury-gray-light px-3 py-2 text-xs rounded text-luxury-black focus:outline-none focus:border-gold-base"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-mono text-zinc-400">Estate Shipping Address *</label>
                          <textarea
                            required
                            value={shippingAddress}
                            onChange={(e) => setShippingAddress(e.target.value)}
                            placeholder="Apartment 4B, Gilded Tower, Kensington Road, London SW7"
                            rows={3}
                            className="w-full bg-luxury-cream border border-luxury-gray-light px-3 py-2 text-xs rounded text-luxury-black focus:outline-none focus:border-gold-base"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STEP 3: PAYMENT PLATFORM CARD FORM */}
                  {checkoutStep === "payment" && (
                    <form onSubmit={handlePlaceOrder} className="space-y-4 animate-soft-fade">
                      <span className="block text-xs uppercase tracking-widest font-mono text-gold-dark font-bold font-semibold">Secure Stripe Payment</span>
                      
                      <div className="space-y-3">
                        <div className="p-3 bg-luxury-black/90 border border-gold-base/30 text-gold-light rounded flex gap-2 items-center text-xs">
                          <ShieldCheck className="w-5 h-5 text-gold-light shrink-0" />
                          <p>We process transactions using dynamic HTTPS security protocols.</p>
                        </div>

                        <div className="space-y-1">
                          <span className="text-[10px] uppercase font-mono text-zinc-400">Cardholder Name</span>
                          <input
                            type="text"
                            required
                            disabled
                            value={recipientName}
                            className="w-full bg-zinc-100 border border-luxury-gray-light px-3 py-2 text-xs rounded text-zinc-500 focus:outline-none"
                          />
                        </div>

                        <div className="space-y-1">
                          <span className="text-[10px] uppercase font-mono text-zinc-400">Card Number *</span>
                          <div className="relative">
                            <CreditCard className="absolute left-3 top-2.5 w-4 h-4 text-zinc-400" />
                            <input
                              type="text"
                              required
                              value={cardNumber}
                              maxLength={19}
                              onChange={(e) => {
                                // Add spatial gaps inside card sequence
                                const val = e.target.value.replace(/\s?/g, "").replace(/(\d{4})/g, "$1 ").trim();
                                setCardNumber(val);
                              }}
                              placeholder="4111 2222 3333 4444"
                              className="w-full bg-luxury-cream border border-luxury-gray-light pl-9 pr-3 py-2 text-xs rounded text-luxury-black focus:outline-none focus:border-gold-base"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div className="space-y-1">
                            <span className="text-[10px] uppercase font-mono text-zinc-400">Expiry MM/YY *</span>
                            <input
                              type="text"
                              required
                              maxLength={5}
                              value={cardExpiry}
                              onChange={(e) => setCardExpiry(e.target.value)}
                              placeholder="12/28"
                              className="w-full bg-luxury-cream border border-luxury-gray-light px-3 py-2 text-xs rounded text-luxury-black focus:outline-none focus:border-gold-base"
                            />
                          </div>

                          <div className="space-y-1">
                            <span className="text-[10px] uppercase font-mono text-zinc-400">Security CVV *</span>
                            <input
                              type="password"
                              required
                              maxLength={3}
                              value={cardCvv}
                              onChange={(e) => setCardCvv(e.target.value)}
                              placeholder="770"
                              className="w-full bg-luxury-cream border border-luxury-gray-light px-3 py-2 text-xs rounded text-luxury-black focus:outline-none focus:border-gold-base"
                            />
                          </div>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-3 bg-gold-base hover:bg-gold-light text-luxury-black font-semibold font-mono text-[11px] uppercase tracking-widest transition rounded mt-2 cursor-pointer"
                      >
                        Authorize & Place Sourced Order (${cartFinalTotal.toLocaleString()})
                      </button>
                    </form>
                  )}

                  {/* SUCCESS RECEIPT STATE */}
                  {checkoutStep === "success" && (
                    <div className="py-8 text-center space-y-4 animate-soft-fade">
                      <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Check className="w-6 h-6" />
                      </div>
                      <h4 className="font-serif text-xl font-medium text-luxury-black">Checkout Successful</h4>
                      <div className="font-mono text-xs text-gold-dark tracking-wider uppercase">Order ID: {latestOrderId}</div>
                      <p className="text-xs text-zinc-500 leading-relaxed max-w-sm mx-auto">
                        Thank you, <strong className="text-luxury-black">{recipientName}</strong>. Our custom ledger has verified your secure transaction. A receipt and shipment schedule coordinates tracking was sent to <strong>{recipientEmail}</strong>.
                      </p>
                      <button
                        onClick={() => {
                          setIsCartOpen(false);
                          setCheckoutStep("cart");
                        }}
                        className="px-6 py-2 border border-luxury-black text-luxury-black hover:bg-luxury-black hover:text-white transition font-mono text-[10px] uppercase font-bold tracking-widest rounded cursor-pointer"
                      >
                        Return To Boutique Shop
                      </button>
                    </div>
                  )}

                </div>
              </div>

              {/* BOTTOM PAYMENT PRICING BAR */}
              {checkoutStep !== "success" && cartItems.length > 0 && (
                <div className="bg-luxury-cream border-t border-luxury-gray-light p-5 shrink-0 space-y-4">
                  <div className="space-y-1">
                    <span className="block text-[8px] font-mono text-zinc-400 uppercase tracking-widest">Apply Invitation Coupon Code:</span>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        placeholder="COUTURE10"
                        className="flex-1 bg-white border border-luxury-gray-light text-xs px-2.5 py-1.5 focus:outline-none"
                      />
                      <button
                        onClick={handleApplyPromo}
                        className="px-3 border border-luxury-black hover:bg-luxury-black hover:text-white font-mono text-[10px] uppercase transition cursor-pointer"
                      >
                        Apply Sku
                      </button>
                    </div>
                    <span className="block text-[9px] text-zinc-400 font-serif leading-tight">Hint: Use 'COUTURE10' for an instant 10% coupon deduction.</span>
                  </div>

                  <div className="space-y-1.5 border-t border-luxury-gray-light pt-3 text-xs">
                    <div className="flex justify-between">
                      <span className="text-zinc-500 uppercase tracking-wider text-[10px] font-mono">Boutique Subtotal:</span>
                      <span className="font-mono text-luxury-black font-semibold">${cartSubtotal.toLocaleString()}</span>
                    </div>

                    {discountPercent > 0 && (
                      <div className="flex justify-between text-rose-700">
                        <span className="uppercase tracking-wider text-[10px] font-mono font-semibold">Couture 10% Discount:</span>
                        <span className="font-mono font-bold">-${couponDiscountSum.toLocaleString()}</span>
                      </div>
                    )}

                    <div className="flex justify-between text-sm pt-2 border-t border-dashed border-luxury-gray-light">
                      <span className="font-serif uppercase tracking-wider text-luxury-black font-bold">Turnover Total:</span>
                      <span className="font-serif font-bold text-luxury-black">${cartFinalTotal.toLocaleString()}</span>
                    </div>
                  </div>

                  {checkoutStep === "cart" && (
                    <button
                      onClick={() => setCheckoutStep("shipping")}
                      className="w-full py-3 bg-luxury-black hover:bg-gold-base text-white hover:text-luxury-black font-semibold font-mono text-[11px] uppercase tracking-widest transition rounded cursor-pointer"
                    >
                      Progress To Shipment
                    </button>
                  )}

                  {checkoutStep === "shipping" && (
                    <button
                      onClick={() => {
                        if (!recipientName || !recipientEmail || !shippingAddress) {
                          alert("Lady, please specify complete shipping names & coordinates.");
                          return;
                        }
                        setCheckoutStep("payment");
                      }}
                      className="w-full py-3 bg-luxury-black hover:bg-gold-base text-white hover:text-luxury-black font-semibold font-mono text-[11px] uppercase tracking-widest transition rounded cursor-pointer"
                    >
                      Authenticate Private Sourcing
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* 5. GORGEOUS FOOTER METRIC LIBRARIES */}
      <Footer onNavigate={(tab) => setActiveTab(tab)} />

    </div>
  );
}
