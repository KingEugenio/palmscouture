import { Product, CollectionItem, BlogArticle, ServicePackage } from "./types";

export const FASHION_PRODUCTS: Product[] = [
  {
    id: "fp_01",
    name: "The Aurelia Silk Gown",
    category: "fashion",
    subcategory: "Couture Gowns",
    price: 3670,
    description: "Flowing floor-length evening gown handcrafted in 100% fine mulberry silk with subtle 24k gold hand-embroidery along the plunging neckline and cuffs. Truly a piece of wearable high art.",
    images: [
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800"
    ],
    inStock: true,
    designer: "Amara Palmer",
    sizes: ["XS", "S", "M", "L"],
    details: [
      "100% mulberry silk body",
      "Genuine 24k gold leaf thread accents",
      "Slight train with invisible zipper closure",
      "Made to order in our London atelier"
    ],
    rating: 5.0,
    reviewsCount: 12
  },
  {
    id: "fp_02",
    name: "Architectural Cashmere Cape",
    category: "fashion",
    subcategory: "Outerwear",
    price: 2150,
    description: "Meticulously structured oversized cape crafted from double-faced Italian cashmere. Features bold geometrical silhouette lines, structured shoulders, and raw-cut silk velvet lapels.",
    images: [
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&q=80&w=800"
    ],
    inStock: true,
    designer: "Amara Palmer",
    sizes: ["S/M", "L/XL"],
    details: [
      "90% organic cashmere, 10% premium silk",
      "Sourced safely from ethically raised sheep",
      "Deep inner cashmere lined smartphone pocket",
      "Signature Palms Couture brushed gold metallic collar chain"
    ],
    rating: 4.9,
    reviewsCount: 24
  },
  {
    id: "fp_03",
    name: "The Obsidian Blazer Ensemble",
    category: "fashion",
    subcategory: "Tailoring",
    price: 1890,
    description: "Double-breasted tailored blazer featuring structured hourglass corset panels and custom Palms gold crest buttons. Hand-pressed satin-lined lapels create a stunning visual contrast.",
    images: [
      "https://images.unsplash.com/photo-1548624149-f7b31668831a?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=800"
    ],
    inStock: true,
    designer: "Amara Palmer",
    sizes: ["XS", "S", "M", "L", "XL"],
    details: [
      "Super 120s virgin wool weave",
      "100% silk habotai inner lining",
      "Padded structured power shoulders",
      "Dual interior pocket inserts"
    ],
    rating: 4.8,
    reviewsCount: 18
  },
  {
    id: "fp_04",
    name: "Alabaster Organza Runway Blouse",
    category: "fashion",
    subcategory: "Shirts",
    price: 1120,
    description: "Ethereal translucent top detailed with billowing structured bishop sleeves and an elegant high scarf neck that cascades into a magnificent back bow. Perfect for luxury layering.",
    images: [
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=800"
    ],
    inStock: true,
    designer: "Amara Palmer",
    sizes: ["XS", "S", "M", "L"],
    details: [
      "100% organic silk organza",
      "High-neck tie collar styling option",
      "Delicate hand-rolled french seams",
      "French mother-of-pearl buttons at cuffs"
    ],
    rating: 4.7,
    reviewsCount: 7
  }
];

export const INTERIOR_PRODUCTS: Product[] = [
  {
    id: "ip_01",
    name: "Palms Marble Coffee Table",
    category: "interior",
    subcategory: "Furniture",
    price: 5400,
    description: "A gorgeous conversation piece crafted from a solid block of Calacatta Viola marble. Bold, dramatic burgundy vein patterns weave through warm cream stone, supported by safe brushed brass cylindrical legs.",
    images: [
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=800"
    ],
    inStock: true,
    designer: "Julian Palmer",
    dimensions: "120cm L x 70cm W x 38cm H",
    details: [
      "Authentic Calacatta Viola stone block",
      "Satin stone polish coating for stain resilience",
      "Brushed solid raw brass underpinning",
      "Weight: approx 115kg (White Glove Delivery Required)"
    ],
    rating: 5.0,
    reviewsCount: 9
  },
  {
    id: "ip_02",
    name: "The Bouclé Solace Lounge Chair",
    category: "interior",
    subcategory: "Furniture",
    price: 3200,
    description: "Sculptural lounge accent chair defined by embracing ergonomic curves and wrapped in cloud-soft premium Belgian bouclé wool. Sits beautifully as a quiet reading corner anchor or majestic fireside pairing.",
    images: [
      "https://images.unsplash.com/photo-1592078615290-033ee584e267?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&q=80&w=800"
    ],
    inStock: true,
    designer: "Julian Palmer",
    dimensions: "92cm L x 88cm W x 74cm H",
    details: [
      "Certified Belgian cotton-wool bouclé wrapping",
      "Solid sustainable walnut internal solid frame",
      "High-resilience foam core wrapping",
      "Includes accent bolster pillow in linen"
    ],
    rating: 4.9,
    reviewsCount: 15
  },
  {
    id: "ip_03",
    name: "Travertine Minimalist Table Lamp",
    category: "interior",
    subcategory: "Lighting",
    price: 890,
    description: "Sophisticated tabletop statement light composed of a sand-pitted natural travertine stone column intersecting a pristine, textured linen fabric drum shade. Gives soft, ambient sculptural luminescence.",
    images: [
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800"
    ],
    inStock: true,
    designer: "Julian Palmer",
    dimensions: "35cm Diameter x 58cm Height",
    details: [
      "Handmade raw Italian travertine body",
      "Natural woven oat-linen shade cover",
      "Fully dimmable custom gold wiring braided cable",
      "Warm LED bulb included in luxury boxing"
    ],
    rating: 4.8,
    reviewsCount: 31
  },
  {
    id: "ip_04",
    name: "Tuscan Walnut Mirror Console",
    category: "interior",
    subcategory: "Furniture",
    price: 4950,
    description: "Remarkably modern wall-flanked floating styled cabinet featuring rich fluted walnut slats, touch-latch storage, and a deep brass inlay. Accompanied by low-profile, matching accent support brackets.",
    images: [
      "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=800"
    ],
    inStock: false,
    designer: "Julian Palmer",
    dimensions: "160cm L x 40cm W x 80cm H",
    details: [
      "FSC-certified Italian walnut exterior",
      "Dual hidden drawers on soft-close dampers",
      "Satin raw brass interior drawer pulls",
      "Safe steel reinforced rear anchor kits"
    ],
    rating: 4.9,
    reviewsCount: 4
  }
];

export const ALL_PRODUCTS = [...FASHION_PRODUCTS, ...INTERIOR_PRODUCTS];

export const COLLECTIONS: CollectionItem[] = [
  {
    id: "col_f1",
    title: "Sartorial Silence Collection",
    season: "Autumn / Winter Haute Couture",
    category: "fashion",
    year: "2026",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800",
    description: "A celebration of silent strength told through precise wool and silk architecture. This runway edit plays with asymmetrical drape lines, sharp structure, and deep earth tones.",
    galleryImages: [
      "https://images.unsplash.com/photo-1548624149-f7b31668831a?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&q=80&w=800"
    ],
    specs: ["Draped Cashmere Coals", "Gold Ring Corsetry", "Handspun Silk Knits"]
  },
  {
    id: "col_f2",
    title: "Ethereal Echoes Resort",
    season: "Spring / Summer Runway",
    category: "fashion",
    year: "2026",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800",
    description: "Breezy translucent organzas and light-diffusing pleated chiffons styled for modern yachting and Mediterranean garden cocktail soirees. Accented by high necklines and ocean-polished bone pearls.",
    galleryImages: [
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800"
    ],
    specs: ["Pleated Silk Organza", "Linen-Laced Tailoring", "Polished Oyster Details"]
  },
  {
    id: "col_i1",
    title: "The Japandi Manorhouse",
    category: "interior",
    year: "2025",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800",
    description: "A sprawling private residence transformation in the Cotswolds. Warm, structured Scandinavian cabinetry meets fluid, hand-built Japanese sliding screens and high-veined marble slabs.",
    galleryImages: [
      "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800"
    ],
    beforeImage: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800", // empty dark dusty room
    afterImage: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800", // beautiful living room
    specs: ["Calacatta Gold kitchen backsplash", "Seamless solid oak custom shelving", "Bespoke ambient lighting cove runs"]
  },
  {
    id: "col_i2",
    title: "The Parisian Penthouse",
    category: "interior",
    year: "2026",
    image: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=800",
    description: "Classic Haussmann cornices and high gilded wall panels modernized with brutalist stone tables, bouclé sofas, and curated museum-quality contemporary oil paintings.",
    galleryImages: [
      "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=800"
    ],
    beforeImage: "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&q=80&w=800", // outdated room
    afterImage: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=800", // luxurious penthouse room
    specs: ["Hand-restored historical wall plaster", "Custom chevron floor polishing", "Curated brass modernist light tubes"]
  }
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: "art_01",
    title: "Sartorial Architecture: The Intersection of Draping and Spatial Form",
    excerpt: "How the physics of folding luxury fabric mirror the timeless layout principles of architectural sanctuaries.",
    content: `Luxury is not merely an aesthetic; it is an spatial and tactile experience of comfort and volume. When fashioning high-end couture, the designer constructs garments relative to three-dimensional human motion—just as an interior architect structures spatial paths relative to living layouts. 

In this column, we dissect how our Autumn/Winter Collection borrows its geometrical proportions directly from structural Japandi architecture. A curved lapel shares the exact mathematical golden spiral of our bespoke Viola marble lounge credenza. By treating fabric as structural panels, we craft attire that maintains clean vertical lines without restricting movement. 

Similarly, our interior design methodology implements rich fabric textures—such as raw silk, heavy linen drapes, and high-pile wool bouclé—to soft-wrap the brutal stone walls of high-end estates. The home becomes a tailored jacket, insulating and framing the dweller from the busy external winds.`,
    category: "Luxury Lifestyle",
    author: "Amara & Julian Palmer",
    date: "2026-05-18",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800",
    tags: ["Philosophy", "Couture Design", "Spatial Aesthetics"],
    comments: [
      {
        id: "comm_01",
        author: "Camille Laurent (Vogue Editor)",
        content: "A masterclass in comparative design theory. This is exactly why Palms Couture operates on an entirely distinct luxury stratosphere.",
        date: "2026-05-19"
      }
    ]
  },
  {
    id: "art_02",
    title: "The Quiet Luxury Palette: Crafting Neutral Havens with Calacatta Viola",
    excerpt: "Ditch the high-contrast whites and embrace deep plum-veined marbles and champagne-gold micro-accents.",
    content: `The modern craving for visual stillness has driven high-end clients away from sterile clinical minimalism. Quiet luxury values heritage materials over high-gloss artificial laminates. Calacatta Viola—with its deep, dramatic, plum and burgundy-gold rivers of crystal calcite—is the definitive stone of this design epoch.

Julian Palmer, co-principal at Palms Couture, details: 'The trick to neutral spaces is visual gravity. A room filled entirely with off-white and beige elements will float and feel empty. By centering a lounge around a solid-carved Calacatta Viola coffee table or a matched floating fireplace hearth, you tie the color story instantly. The deep purple veins echo rich mohair velvets, while the soft cream background matches cashmere drapes.'

We walk through the steps of crafting neutral havens:
1. Establish a neutral light base using lime-wash plaster walls instead of flat ceiling paints.
2. Layer textiles of contrasting pile lengths (flat raw silk under looped loop-wool chairs).
3. Introduce elements with significant visual weight, such as hand-carved travertine lamps, fluted walnut consoles, and heavy-grain marble slabs.`,
    category: "Interior Design",
    author: "Julian Palmer",
    date: "2026-05-10",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800",
    tags: ["Marble Styles", "Bespoke Furniture", "Chic Palettes"],
    comments: []
  },
  {
    id: "art_03",
    title: "Haute Couture Bridal Design: From Initial Charcoal Sketch to Imperial Aisle",
    excerpt: "Step behind the heavy linen curtains of our London atelier to observe the creation of a 300-hour bridal masterpiece.",
    content: `Creating a bespoke bridal silhouette is a deeply emotional, shared creative odyssey. It begins with conversations—not drafts. We discuss how the bride wishes to feel, the historical architecture of the venue, and the natural lighting cast throughout the wedding day.

Amara Palmer leads our couture operations, detailing her hands-on draping routine: 'Direct draping on a custom-fitted mannequin is where the dress discovers its breath. Sketching is theoretical; silk satin-face organza behaves dynamically according to grain cut.' 

This article outlines how we craft our signature look:
- Hand-picking french lace in Calais-Caudry.
- Sourcing certified Mulberry silk woven sequentially in specialized looms.
- Creating the structural inner petticoat corset tailored to micrometrical precision.
- Executing multiple delicate fittings where hem drapes are adjusted dynamically in high heels.`,
    category: "Fashion Trends",
    author: "Amara Palmer",
    date: "2026-04-29",
    readTime: "12 min read",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=800",
    tags: ["Bridal Special", "Inside Atelier", "Craftsmanship"],
    comments: []
  }
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: "pkg_f1",
    title: "Bespoke Autumn Couture Wardrobe",
    category: "fashion",
    price: "From $12,500",
    deliveryTime: "6-8 Weeks Delivery",
    description: "A completely custom designed capsule collection tailored to your precise personal lifestyle, body geometry, and social calendar. Hand-drafted patterns and elite materials.",
    features: [
      "In-person or private virtual measurement & color consult",
      "3 custom hand-sketched designs and luxury fabric swatch books",
      "1 Custom Evening Silk Gown & 2 Structured Atelier Outfits",
      "Two dedicated intermediate atelier fittings (with champagne reception)",
      "Complimentary worldwide VIP white-glove shipping"
    ]
  },
  {
    id: "pkg_i1",
    title: "Bespoke Spatial Architecture Concept",
    category: "interior",
    price: "From $24,000",
    deliveryTime: "8-12 Weeks Delivery",
    description: "Full interior remodelling consultation and structural specifications package for three premium rooms of your residence, executed by Julian Palmer and our premier construction networks.",
    features: [
      "Complete site measurements, structural assessment, and floorplan drafts",
      "Interactive 3D structural visual renders & CAD layout specifications",
      "Full textile, marble, lighting fixtures, and paint finish mood board packages",
      "Curation and priority access to bespoke furniture pieces (20% VIP showroom discount)",
      "Dedicated general contractor oversight & final installation dressing"
    ]
  },
  {
    id: "pkg_vip",
    title: "The Palms Signature Imperial Guild",
    category: "vip",
    price: "Price on Private Request",
    deliveryTime: "Ongoing Masterful Collaboration",
    description: "Our signature, ultra-exclusive complete lifestyle alignment package. Co-directors Amara and Julian Palmer completely synchronize your high-fashion wardrobe and your luxury real estate portfolio.",
    features: [
      "Immediate personal mobile line access to Amara & Julian Palmer",
      "Harmonized wardrobe tailoring matching your newly fitted architectural spaces",
      "Priority styling and custom VIP seating for Paris, London, and New York runway slots",
      "Unlimited custom-designed garments & complete estate sourcing consultancy",
      "Bi-annual white glove archive maintenance for fine couture storage"
    ]
  }
];

export const TESTIMONIALS = [
  {
    id: "test_1",
    name: "Baroness Sylvia von Bismarck",
    role: "Private Art Collector, Munich",
    text: "Palms Couture redefined how I inhabit space and drape my body. Julian's living room layout for my villa, combined with Amara's tailored woolen capes, makes me feel like a walking sculpture in my own gallery.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300"
  },
  {
    id: "test_2",
    name: "Aidan Sterling",
    role: "Founder, Sterling Fine Estates",
    text: "The Viola marble coffee table is absolute perfection, but the Spatial Concept package we ordered for our Penthouse blew our expectations away. Our listing sold in record time, with buyers immediately demanding the furniture and curtains remain.",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300"
  },
  {
    id: "test_3",
    name: "Yasmin Al-Maktoum",
    role: "Philanthropist & Patron of Arts",
    text: "Amara's eye for silk drapes and pure custom-designed lines is matchless. Our VIP imperial package has aligned my styling with my architecture, creating deep, beautiful harmony across our homes.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300"
  }
];
