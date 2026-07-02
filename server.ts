import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

// In-memory data store for persistent simulation on the active server instance
let bookingsList: any[] = [
  {
    id: "bk_sample_1",
    clientName: "Countess Jacqueline de Valois",
    clientEmail: "jacqueline@valois.fr",
    clientPhone: "+33 6 42 12 18 90",
    serviceType: "Bespoke Autumn Couture Wardrobe",
    consultationType: "video",
    date: "2026-06-15",
    time: "14:00",
    notes: "Requires coordination with high-end Parisian winter outerwear items already cataloged.",
    status: "confirmed",
    createdAt: "2026-05-25T10:00:00Z"
  },
  {
    id: "bk_sample_2",
    clientName: "Jonathan Sterling",
    clientEmail: "jon@sterlingestates.com",
    clientPhone: "+44 7700 900077",
    serviceType: "Bespoke Spatial Architecture Concept",
    consultationType: "in-person",
    date: "2026-06-20",
    time: "11:00",
    notes: "Site walkthrough at the Belgravia Penthouse construction site.",
    status: "pending",
    createdAt: "2026-05-25T11:30:00Z"
  }
];

let ordersList: any[] = [
  {
    id: "ord_sample_1",
    customerName: "Baron Aiden Sterling",
    customerEmail: "aiden@sterlingestates.com",
    items: [
      {
        product: {
          id: "ip_01",
          name: "Palms Marble Coffee Table",
          price: 5400,
          category: "interior"
        },
        quantity: 1
      },
      {
        product: {
          id: "fp_02",
          name: "Architectural Cashmere Cape",
          price: 2150,
          category: "fashion"
        },
        quantity: 1,
        selectedSize: "S/M"
      }
    ],
    totalAmount: 7550,
    shippingAddress: "12 Eaton Square, Belgravia, London SW1W",
    status: "processing",
    createdAt: "2026-05-24T15:20:00Z"
  }
];

let visitorStats = {
  totalVisits: 1420,
  inquiries: 45,
  conversionRate: 3.2
};

// Lazy-initialized Gemini client helper
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is not defined in credentials. Please add it to Settings > Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        }
      }
    });
  }
  return aiClient;
}

async function run() {
  const app = express();
  const PORT = 3000;

  // Middleware
  app.use(express.json());

  // -------------------------------------------------------------------
  // API ROUTES
  // -------------------------------------------------------------------

  // Get Analytics Dashboard Statistics
  app.get("/api/admin/stats", (req, res) => {
    try {
      const salesCombined = ordersList.reduce((sum, o) => sum + o.totalAmount, 0);
      res.json({
        totalRevenue: salesCombined,
        totalBookingsCount: bookingsList.length,
        pendingBookingsCount: bookingsList.filter(b => b.status === "pending").length,
        totalOrdersCount: ordersList.length,
        stats: visitorStats,
        bookings: bookingsList,
        orders: ordersList
      });
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  // Create Shopping Checkout Order
  app.post("/api/orders", (req, res) => {
    try {
      const { customerName, customerEmail, items, totalAmount, shippingAddress, promoCode } = req.body;

      if (!customerName || !customerEmail || !items || items.length === 0 || !shippingAddress) {
        return res.status(400).json({ error: "High-end checkout requires complete billing, item, and address info." });
      }

      const orderId = "ord_" + Math.random().toString(36).substr(2, 9);
      const newOrder = {
        id: orderId,
        customerName,
        customerEmail,
        items,
        totalAmount,
        shippingAddress,
        promoCode: promoCode || null,
        status: "processing",
        createdAt: new Date().toISOString()
      };

      ordersList.unshift(newOrder);
      visitorStats.inquiries += 1; // Increment actions
      res.status(201).json({ success: true, order: newOrder });
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  // Post Scheduling Consultation Booking
  app.post("/api/bookings", (req, res) => {
    try {
      const { clientName, clientEmail, clientPhone, serviceType, consultationType, date, time, notes } = req.body;

      if (!clientName || !clientEmail || !clientPhone || !serviceType || !date || !time) {
        return res.status(400).json({ error: "Incomplete details. All fields are required for private scheduling vetting." });
      }

      const bookingId = "bk_" + Math.random().toString(36).substr(2, 9);
      const newBooking = {
        id: bookingId,
        clientName,
        clientEmail,
        clientPhone,
        serviceType,
        consultationType: consultationType || "video",
        date,
        time,
        notes: notes || "",
        status: "pending",
        createdAt: new Date().toISOString()
      };

      bookingsList.unshift(newBooking);
      visitorStats.inquiries += 1;
      res.status(201).json({ success: true, booking: newBooking });
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  // Admin Change status endpoint
  app.post("/api/admin/bookings/:id/status", (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const booking = bookingsList.find(b => b.id === id);
      if (booking) {
        booking.status = status;
        return res.json({ success: true, booking });
      }
      res.status(404).json({ error: "Booking not found" });
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  app.post("/api/admin/orders/:id/status", (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;
      const order = ordersList.find(o => o.id === id);
      if (order) {
        order.status = status;
        return res.json({ success: true, order });
      }
      res.status(404).json({ error: "Order not found" });
    } catch (e: any) {
      res.status(500).json({ error: e.message });
    }
  });

  // Luxury Design Consultation Gemini AI Concierge
  app.post("/api/gemini/consult", async (req, res) => {
    try {
      const { prompt, chatHistory } = req.body;

      if (!prompt) {
        return res.status(400).json({ error: "Design prompt must be specified to inquire the concierge." });
      }

      const client = getGeminiClient();

      // Format elegant structural chat context matching Palms Couture styling guidelines
      let chatPromptBuilder = `You are the digital high-end luxury Design Concierge AI for the elite brand 'PALMS COUTURE' (founded by Amara Palmer, world-class haute couture designer, and Julian Palmer, master architectural interior designer).
The website showcases exquisite silk gowns, double-faced cashmere outerwear, and tailored Obsidian suits. In interiors, it showcases palatial Cotswolds Japandi manors, Calacatta Viola marble coffee tables, fluted walnut consoles, and Parisian boucle lounges.

Client is asking a design inquiry. Answer elegantly with beautiful, rich prose. Use design vocabulary (such as "visual weight", "tactile softness", "spatial lines", "warm tones", "geometrical contrast"). Use bullet points or numbers for clarity. Speak with refined hospitality, professional aristocratic poise, and warm wisdom.

Here are the previously discussed inputs if any for alignment:\n`;

      if (chatHistory && Array.isArray(chatHistory)) {
        chatHistory.slice(-6).forEach((msg: any) => {
          chatPromptBuilder += `${msg.role === "user" ? "Client" : "Concierge"}: ${msg.text}\n`;
        });
      }

      chatPromptBuilder += `Client: ${prompt}\nConcierge:`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: chatPromptBuilder,
        config: {
          systemInstruction: "You are the aristocratic, elite senior style and spatial designer AI Concierge for Palms Couture. Be helpful, deeply inspiring, classy, and professional. Ensure all markdown lists are spacious and visual.",
          temperature: 0.8
        }
      });

      const responseText = response.text || "Your Palms Couture Concierge is processing your aesthetic vision. Please inquire again.";
      res.json({ text: responseText });
    } catch (e: any) {
      console.error("Gemini API error:", e);
      res.status(500).json({
        error: "Your Palms Couture AI Stylist is temporarily drawing sketches offline. " + e.message
      });
    }
  });

  // -------------------------------------------------------------------
  // SPA / ASSET SERVING MIDDLEWARE
  // -------------------------------------------------------------------

  if (process.env.NODE_ENV !== "production") {
    // Mount Vite dev server middleware to enable typescript hot assets loading
    console.log("Starting server in DEVELOPMENT mode with Vite integration...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Starting server in PRODUCTION mode...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  // Listen on unified Hardcoded Container IP & Port 3000
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Palms Couture Server running and accessible on port http://0.0.0.0:${PORT}`);
  });
}

run().catch((error) => {
  console.error("Fatal error during Palms Couture server bootstrap:", error);
});
