import { useState, useEffect, FormEvent } from "react";
import { ShieldCheck, BarChart3, CalendarRange, ShoppingBag, MailCheck, UserCheck, Eye, Compass, LogOut, CheckCircle, RefreshCw, Layers } from "lucide-react";

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);

  const [statsData, setStatsData] = useState<any | null>(null);
  const [refreshLoading, setRefreshLoading] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState<"analytics" | "bookings" | "orders">("analytics");
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const fetchStats = async () => {
    setRefreshLoading(true);
    try {
      const response = await fetch("/api/admin/stats");
      if (response.ok) {
        const data = await response.json();
        setStatsData(data);
      }
    } catch (e) {
      console.error("Error loading admin stats:", e);
    } finally {
      setRefreshLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchStats();
    }
  }, [isAuthenticated]);

  const handleLoginSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoginError(null);

    // Highly readable aristocratic admin override simple credentials
    if (email === "admin@palms.couture" && password === "couture2026") {
      setIsAuthenticated(true);
    } else {
      setLoginError("Invalid clearance codes. Please use admin@palms.couture and couture2026");
    }
  };

  const updateBookingStatus = async (id: string, newStatus: string) => {
    try {
      const response = await fetch(`/api/admin/bookings/${id}/status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (response.ok) {
        setStatusMessage(`Successfully marked booking ${id} as ${newStatus}.`);
        fetchStats(); // reload
        setTimeout(() => setStatusMessage(null), 3000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const updateOrderStatus = async (id: string, newStatus: string) => {
    try {
      const response = await fetch(`/api/admin/orders/${id}/status`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (response.ok) {
        setStatusMessage(`Successfully marked order ${id} as ${newStatus}.`);
        fetchStats(); // reload
        setTimeout(() => setStatusMessage(null), 3000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="w-full max-w-md mx-auto my-12 p-6 bg-luxury-charcoal border border-gold-base/30 text-white rounded shadow-2xl animate-soft-fade">
        <div className="text-center mb-6">
          <div className="inline-flex p-2.5 bg-gold-dark/10 text-gold-light border border-gold-base/30 rounded-full mb-3">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-2xl text-white tracking-tight uppercase">Atelier Sourcing Vault</h3>
          <p className="text-[10px] text-gold-light tracking-widest font-mono uppercase mt-1">Clearance Authentication</p>
        </div>

        <form onSubmit={handleLoginSubmit} className="space-y-4">
          {loginError && (
            <div className="p-3 bg-red-950/40 border border-red-500/30 rounded text-[11px] text-red-200 text-center">
              {loginError}
            </div>
          )}

          <div className="space-y-1">
            <span className="block text-[10px] uppercase font-mono text-zinc-400">Atelier ID Email</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@palms.couture"
              className="w-full bg-luxury-black border border-zinc-800 text-xs px-3 py-2 rounded focus:outline-none focus:border-gold-base placeholder-zinc-600 text-white"
            />
          </div>

          <div className="space-y-1">
            <span className="block text-[10px] uppercase font-mono text-zinc-400">Security Phrase</span>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="couture2026"
              className="w-full bg-luxury-black border border-zinc-800 text-xs px-3 py-2 rounded focus:outline-none focus:border-gold-base placeholder-zinc-600 text-white"
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-gold-base hover:bg-gold-light text-luxury-black font-semibold font-mono text-[11px] tracking-widest uppercase transition rounded mt-2 cursor-pointer"
          >
            Access Sourcing System
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-zinc-800 text-center text-[10px] text-zinc-500 font-mono">
          <p>AUTHORIZED INTERNAL AUDIT ONLY</p>
          <p className="text-[9px] mt-1 text-gold-light/40">Credential Tip: Use admin@palms.couture & couture2026</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-luxury-black text-white p-4 md:p-8 border border-zinc-800 rounded shadow-xl animate-soft-fade" id="admin-dashboard-container">
      {/* TOP HEADER */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-zinc-800 pb-5 mb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-1.5 py-0.5 bg-gold-dark/20 text-gold-light border border-gold-base/30 rounded font-mono text-[9px] tracking-widest uppercase">
              Staff Live Session
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
          </div>
          <h2 className="font-serif text-3xl font-medium tracking-tight text-white mt-1">Palms Couture Vault Control</h2>
          <p className="text-xs text-zinc-400 font-mono uppercase tracking-widest">Global CRM & Checkout Logs</p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={fetchStats}
            disabled={refreshLoading}
            className="p-2 border border-zinc-850 hover:border-gold-base/30 text-zinc-400 hover:text-gold-light rounded transition flex items-center gap-1.5 text-xs font-mono"
          >
            <RefreshCw className={`w-3 h-3 ${refreshLoading ? "animate-spin" : ""}`} />
            Sync Vault
          </button>
          <button
            onClick={() => setIsAuthenticated(false)}
            className="p-2 border border-red-900/30 hover:border-red-500/50 text-zinc-400 hover:text-red-400 rounded transition flex items-center gap-1.5 text-xs font-mono"
          >
            <LogOut className="w-3" />
            Lock System
          </button>
        </div>
      </div>

      {/* DASHBOARD SHEETS STATS */}
      {statsData && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-luxury-charcoal border border-zinc-850 p-4 rounded text-center">
            <span className="text-[9px] font-mono uppercase text-zinc-500 tracking-widest block">Combined Vault Turnover</span>
            <p className="text-xl md:text-2xl font-serif text-gold-light font-bold mt-1">
              ${statsData.totalRevenue.toLocaleString()}
            </p>
            <span className="text-[10px] text-zinc-400 font-mono uppercase mt-1 block">Live Boutique Ledger</span>
          </div>

          <div className="bg-luxury-charcoal border border-zinc-850 p-4 rounded text-center">
            <span className="text-[9px] font-mono uppercase text-zinc-500 tracking-widest block">Consultation Rosters</span>
            <p className="text-xl md:text-2xl font-serif text-white font-bold mt-1">
              {statsData.totalBookingsCount}
            </p>
            <span className="text-[10px] text-gold-light font-mono uppercase mt-1 block">
              {statsData.pendingBookingsCount} Vetting Pending
            </span>
          </div>

          <div className="bg-luxury-charcoal border border-zinc-850 p-4 rounded text-center">
            <span className="text-[9px] font-mono uppercase text-zinc-500 tracking-widest block">Physical Orders Catalog</span>
            <p className="text-xl md:text-2xl font-serif text-white font-bold mt-1">
              {statsData.totalOrdersCount}
            </p>
            <span className="text-[10px] text-zinc-400 font-mono uppercase mt-1 block">Processed Securely</span>
          </div>

          <div className="bg-luxury-charcoal border border-zinc-850 p-4 rounded text-center">
            <span className="text-[9px] font-mono uppercase text-zinc-500 tracking-widest block">Interactive Analytics</span>
            <p className="text-xl md:text-2xl font-serif text-white font-bold mt-1">
              {statsData.stats.totalVisits}
            </p>
            <span className="text-[10px] text-zinc-400 font-mono uppercase mt-1 block">
              {statsData.stats.inquiries} Client Enquiries
            </span>
          </div>
        </div>
      )}

      {statusMessage && (
        <div className="p-3 bg-emerald-950/40 border border-emerald-500/50 text-emerald-200 text-xs text-center rounded mb-6 flex items-center justify-center gap-2 animate-soft-fade">
          <CheckCircle className="w-4 h-4" />
          <span>{statusMessage}</span>
        </div>
      )}

      {/* TABS CONTROLLERS */}
      <div className="flex gap-2 border-b border-zinc-850 pb-3 mb-6">
        <button
          onClick={() => setActiveSubTab("analytics")}
          className={`pb-1 px-4 text-xs font-mono uppercase tracking-wider transition relative ${
            activeSubTab === "analytics" ? "text-gold-light" : "text-zinc-500 hover:text-zinc-300"
          }`}
        >
          Analytics & Graphs
          {activeSubTab === "analytics" && <span className="absolute bottom-[-13px] left-0 right-0 h-[2px] bg-gold-base"></span>}
        </button>

        <button
          onClick={() => setActiveSubTab("bookings")}
          className={`pb-1 px-4 text-xs font-mono uppercase tracking-wider transition relative ${
            activeSubTab === "bookings" ? "text-gold-light" : "text-zinc-500 hover:text-zinc-300"
          }`}
        >
          Vetting Rosters ({statsData?.bookings.length || 0})
          {activeSubTab === "bookings" && <span className="absolute bottom-[-13px] left-0 right-0 h-[2px] bg-gold-base"></span>}
        </button>

        <button
          onClick={() => setActiveSubTab("orders")}
          className={`pb-1 px-4 text-xs font-mono uppercase tracking-wider transition relative ${
            activeSubTab === "orders" ? "text-gold-light" : "text-zinc-500 hover:text-zinc-300"
          }`}
        >
          Boutique Orders ({statsData?.orders.length || 0})
          {activeSubTab === "orders" && <span className="absolute bottom-[-13px] left-0 right-0 h-[2px] bg-gold-base"></span>}
        </button>
      </div>

      {/* TAB SHEETS */}

      {/* 1. ANALYTICS & GRAPHS SHEET */}
      {activeSubTab === "analytics" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-luxury-charcoal/50 border border-zinc-850 p-5 rounded">
              <h4 className="font-serif text-lg text-white font-medium mb-3">Weekly Client Engagement Metrics</h4>
              <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest block mb-4">Action interactions tracked via dashboard API</p>

              {/* Grid Bar chart simulation */}
              <div className="space-y-3 pt-2">
                {[
                  { label: "Haute Couture measurement consults", value: 42, color: "bg-gold-base" },
                  { label: "Viola travertine spatial layouts requested", value: 68, color: "bg-gold-light" },
                  { label: "Boutique checkout completions", value: 24, color: "bg-zinc-400" },
                  { label: "Gemini AI interactive styling conversations", value: 87, color: "bg-zinc-100" }
                ].map((item, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-zinc-300">{item.label}</span>
                      <span className="font-mono text-gold-light font-semibold">{item.value}%</span>
                    </div>
                    <div className="w-full bg-zinc-900 h-2 rounded overflow-hidden">
                      <div className={`${item.color} h-full rounded`} style={{ width: `${item.value}%` }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-luxury-charcoal/50 border border-zinc-850 p-5 rounded space-y-4">
              <h4 className="font-serif text-lg text-white font-medium">Clearance System Information</h4>
              <p className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest block mb-2">Security protocols & static endpoints</p>

              <div className="text-xs space-y-2 border-t border-zinc-800 pt-3">
                <div className="flex justify-between py-1 border-b border-zinc-900">
                  <span className="text-zinc-400">Database Engine:</span>
                  <span className="font-mono text-zinc-200">Express In-Memory CRM Cache Suite</span>
                </div>
                <div className="flex justify-between py-1 border-b border-zinc-900">
                  <span className="text-zinc-400">Security Clearance Token:</span>
                  <span className="font-mono text-emerald-400">Palms-JWT-OAuth-Simulated-Active</span>
                </div>
                <div className="flex justify-between py-1 border-b border-zinc-900">
                  <span className="text-zinc-400">Server Host Port:</span>
                  <span className="font-mono text-zinc-200">http://0.0.0.0:3000 (Vite Reverse Mounted)</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-zinc-400">Root Node Context:</span>
                  <span className="font-mono text-gold-light">DEVELOPMENT-production hybrid environment v25</span>
                </div>
              </div>

              <div className="p-3 bg-gold-dark/10 border border-gold-base/20 rounded flex gap-3 text-xs text-gold-light items-start">
                <ShieldCheck className="w-5 h-5 shrink-0" />
                <p>
                  You are logged into the Palms Couture private staff database. Any database changes made here persist dynamically inside the running server instance.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. SCHEDULING ROSTER SHEET */}
      {activeSubTab === "bookings" && (
        <div className="overflow-x-auto">
          {statsData && statsData.bookings.length === 0 ? (
            <p className="text-center text-xs text-zinc-500 py-6">No scheduling files recorded in current vault.</p>
          ) : (
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-zinc-800 font-mono uppercase tracking-wider text-zinc-500">
                  <th className="py-2.5">Client Details</th>
                  <th className="py-2.5">Requested Service</th>
                  <th className="py-2.5">Medium</th>
                  <th className="py-2.5">Desired Date / Slot</th>
                  <th className="py-2.5 text-center">Status</th>
                  <th className="py-2.5 text-right font-semibold">Clearance Commands</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900">
                {statsData?.bookings.map((bk: any) => (
                  <tr key={bk.id} className="hover:bg-zinc-950/40 transition">
                    <td className="py-3">
                      <div className="font-serif text-sm text-white font-medium">{bk.clientName}</div>
                      <div className="text-[10px] text-zinc-400 font-mono mt-1">{bk.clientEmail} | {bk.clientPhone}</div>
                    </td>
                    <td className="py-3">{bk.serviceType}</td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded uppercase text-[9px] font-mono tracking-wider font-semibold border ${
                        bk.consultationType === "video" ? "bg-cyan-950/40 text-cyan-200 border-cyan-800" : "bg-purple-950/40 text-purple-200 border-purple-800"
                      }`}>
                        {bk.consultationType}
                      </span>
                    </td>
                    <td className="py-3">
                      <div className="font-mono text-zinc-300">{bk.date}</div>
                      <div className="font-mono text-gold-light text-[10px] uppercase mt-0.5">Hour {bk.time}</div>
                    </td>
                    <td className="py-3 text-center">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-mono tracking-widest uppercase font-semibold ${
                        bk.status === "confirmed" ? "bg-emerald-950 text-emerald-400 border border-emerald-800" : "bg-amber-950 text-amber-400 border border-amber-800"
                      }`}>
                        {bk.status}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <div className="inline-flex gap-1.5">
                        {bk.status === "pending" && (
                          <button
                            onClick={() => updateBookingStatus(bk.id, "confirmed")}
                            className="px-2 py-1 bg-emerald-500 hover:bg-emerald-400 text-black text-[10px] font-mono uppercase font-semibold rounded cursor-pointer transition"
                          >
                            Approve
                          </button>
                        )}
                        <button
                          onClick={() => updateBookingStatus(bk.id, "completed")}
                          className="px-2 py-1 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white text-[10px] font-mono uppercase rounded cursor-pointer transition"
                        >
                          Archive
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* 3. CHECKOUT ENVELOPE ORDERS SHEET */}
      {activeSubTab === "orders" && (
        <div className="overflow-x-auto">
          {statsData && statsData.orders.length === 0 ? (
            <p className="text-center text-xs text-zinc-500 py-6">No premium checkouts completed in this session.</p>
          ) : (
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-zinc-800 font-mono uppercase tracking-wider text-zinc-500">
                  <th className="py-2.5">Order Bundle ID</th>
                  <th className="py-2.5">Premium Buyer</th>
                  <th className="py-2.5">Sourced Sku Items</th>
                  <th className="py-2.5">Shipping Estate Address</th>
                  <th className="py-2.5">Turnover Amount</th>
                  <th className="py-2.5">Status</th>
                  <th className="py-2.5 text-right font-semibold">Catalog Command</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-900">
                {statsData?.orders.map((ord: any) => (
                  <tr key={ord.id} className="hover:bg-zinc-950/40 transition">
                    <td className="py-3 font-mono text-[10px] text-zinc-400 uppercase">{ord.id}</td>
                    <td className="py-3">
                      <div className="font-serif text-sm font-medium text-white">{ord.customerName}</div>
                      <div className="text-[10px] text-zinc-400 font-mono mt-0.5">{ord.customerEmail}</div>
                    </td>
                    <td className="py-3 space-y-1 max-w-[200px]">
                      {ord.items.map((it: any, index: number) => (
                        <div key={index} className="text-[11px] truncate">
                          - {it.product.name} (x{it.quantity}) {it.selectedSize ? `[Size ${it.selectedSize}]` : ""}
                        </div>
                      ))}
                    </td>
                    <td className="py-3 text-zinc-300 italic max-w-[150px] truncate" title={ord.shippingAddress}>
                      {ord.shippingAddress}
                    </td>
                    <td className="py-3 font-serif font-bold text-gold-light">${ord.totalAmount.toLocaleString()}</td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded text-[9px] font-mono tracking-widest uppercase font-semibold ${
                        ord.status === "shipped" ? "bg-blue-950 text-blue-400 border border-blue-800" : "bg-indigo-950 text-indigo-400 border border-indigo-800"
                      }`}>
                        {ord.status}
                      </span>
                    </td>
                    <td className="py-3 text-right">
                      <div className="inline-flex gap-1.5">
                        {ord.status === "processing" && (
                          <button
                            onClick={() => updateOrderStatus(ord.id, "shipped")}
                            className="px-2 py-1 bg-gold-base hover:bg-gold-light text-black text-[10px] font-mono uppercase font-semibold rounded cursor-pointer transition"
                          >
                            Dispatch Sku
                          </button>
                        )}
                        <button
                          onClick={() => updateOrderStatus(ord.id, "delivered")}
                          className="px-2 py-1 border border-zinc-800 hover:border-zinc-700 text-zinc-400 text-[10px] font-mono uppercase rounded cursor-pointer transition"
                        >
                          Complete Delivery
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}
