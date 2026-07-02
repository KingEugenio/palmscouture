import { useState, FormEvent } from "react";
import { ServicePackage } from "../types";
import { SERVICE_PACKAGES } from "../data";
import { Calendar, Clock, Sparkles, User, Mail, Phone, Info } from "lucide-react";

interface BookingSectionProps {
  onBookingConfirmed?: () => void;
}

export default function BookingSection({ onBookingConfirmed }: BookingSectionProps) {
  // Booking Form State
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [serviceType, setServiceType] = useState(SERVICE_PACKAGES[0].title);
  const [consultationType, setConsultationType] = useState<"video" | "in-person">("video");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [notes, setNotes] = useState("");

  const [loading, setLoading] = useState(false);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<any | null>(null);

  // Suggested time slots for luxury booking calendar
  const timeSlots = ["09:00", "11:00", "14:00", "16:00", "18:00"];

  const handleBookingSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorStatus(null);

    const payload = {
      clientName,
      clientEmail,
      clientPhone,
      serviceType,
      consultationType,
      date,
      time,
      notes,
    };

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Booking server error.");
      }

      setSuccessData(data.booking);
      if (onBookingConfirmed) onBookingConfirmed();

      // Reset fields
      setClientName("");
      setClientEmail("");
      setClientPhone("");
      setNotes("");
      setDate("");
      setTime("");
    } catch (err: any) {
      console.error(err);
      setErrorStatus(err.message || "Something failed during booking coordination.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full bg-luxury-charcoal text-luxury-cream p-6 md:p-12 border border-gold-dark/30 rounded shadow-2xl" id="booking-section-wrapper">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <p className="text-xs uppercase tracking-widest text-gold-light font-mono mb-2">Exclusive Consultations</p>
          <h3 className="font-serif text-3xl md:text-4xl text-white font-medium tracking-tight">Vetting & Design Scheduling</h3>
          <p className="text-sm text-luxury-gray-light mt-2 max-w-lg mx-auto">
            Review design timelines and arrange measurements with our lead designers in-house at our London gallery or via private premium live streams.
          </p>
        </div>

        {successData ? (
          <div className="bg-luxury-black/60 border border-gold-base/50 p-6 md:p-8 rounded text-center animate-soft-fade">
            <div className="inline-flex items-center justify-center w-14 h-14 bg-gold-dark/20 text-gold-light rounded-full mb-4 ring-2 ring-gold-base/20">
              <Sparkles className="w-6 h-6" />
            </div>
            <h4 className="font-serif text-2xl text-white font-medium mb-1">Receipt Confirmed</h4>
            <span className="font-mono text-xs text-gold-light tracking-widest uppercase block mb-4">Vetting ID: {successData.id}</span>
            <p className="text-sm text-luxury-gray-light max-w-md mx-auto mb-6">
              Thank you, <strong className="text-white">{successData.clientName}</strong>. Our private secretary is verifying your request for the <strong className="text-white">{successData.serviceType}</strong> scheduled on <span className="text-gold-light font-mono font-bold">{successData.date}</span> at <span className="text-gold-light font-mono font-bold">{successData.time}</span>. A luxury dossier has been sent to <span className="text-gold-light">{successData.clientEmail}</span>.
            </p>
            <button
              onClick={() => setSuccessData(null)}
              className="px-6 py-2 border border-gold-base text-gold-light hover:bg-gold-base hover:text-luxury-black transition"
            >
              Arrange Another Consultation
            </button>
          </div>
        ) : (
          <form onSubmit={handleBookingSubmit} className="space-y-6">
            {errorStatus && (
              <div className="p-4 bg-red-950/40 border border-red-500/50 text-red-200 text-xs text-center rounded flex items-center justify-center gap-2">
                <Info className="w-4 h-4 shrink-0" />
                <span>{errorStatus}</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Client Name */}
              <div className="space-y-1">
                <label className="block text-xs uppercase tracking-wider text-gold-light font-mono">Your Name *</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 w-4 h-4 text-gold-light/60" />
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Baroness Sylvia"
                    className="w-full bg-luxury-black/50 border border-luxury-gray-dark py-2 pl-9 pr-4 rounded text-sm text-white placeholder-white/20 focus:outline-none focus:border-gold-base"
                  />
                </div>
              </div>

              {/* Client Email */}
              <div className="space-y-1">
                <label className="block text-xs uppercase tracking-wider text-gold-light font-mono">Private Email *</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 w-4 h-4 text-gold-light/60" />
                  <input
                    type="email"
                    required
                    value={clientEmail}
                    onChange={(e) => setClientEmail(e.target.value)}
                    placeholder="sylvia@bismarck.de"
                    className="w-full bg-luxury-black/50 border border-luxury-gray-dark py-2 pl-9 pr-4 rounded text-sm text-white placeholder-white/20 focus:outline-none focus:border-gold-base"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Telephone */}
              <div className="space-y-1">
                <label className="block text-xs uppercase tracking-wider text-gold-light font-mono">Contact Phone *</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-3 w-4 h-4 text-gold-light/60" />
                  <input
                    type="tel"
                    required
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    placeholder="+49 170 1234567"
                    className="w-full bg-luxury-black/50 border border-luxury-gray-dark py-2 pl-9 pr-4 rounded text-sm text-white placeholder-white/20 focus:outline-none focus:border-gold-base"
                  />
                </div>
              </div>

              {/* Service Type Selection */}
              <div className="space-y-1">
                <label className="block text-xs uppercase tracking-wider text-gold-light font-mono">Service Package *</label>
                <select
                  required
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="w-full bg-luxury-black/50 border border-luxury-gray-dark py-2 px-3 rounded text-sm text-white focus:outline-none focus:border-gold-base appearance-none cursor-pointer"
                >
                  {SERVICE_PACKAGES.map((pkg) => (
                    <option key={pkg.id} value={pkg.title} className="bg-luxury-charcoal text-white">
                      {pkg.title} ({pkg.price})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Consultation Medium */}
            <div className="space-y-2">
              <span className="block text-xs uppercase tracking-wider text-gold-light font-mono">Consultation Medium</span>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setConsultationType("video")}
                  className={`flex-1 py-2 px-4 border text-xs uppercase tracking-wider font-mono rounded transition ${
                    consultationType === "video"
                      ? "border-gold-base bg-gold-dark/20 text-white"
                      : "border-luxury-gray-dark bg-transparent text-luxury-gray-light hover:border-gold-light/30"
                  }`}
                >
                  Sartorial Video Stream (Worldwide)
                </button>
                <button
                  type="button"
                  onClick={() => setConsultationType("in-person")}
                  className={`flex-1 py-2 px-4 border text-xs uppercase tracking-wider font-mono rounded transition ${
                    consultationType === "in-person"
                      ? "border-gold-base bg-gold-dark/20 text-white"
                      : "border-luxury-gray-dark bg-transparent text-luxury-gray-light hover:border-gold-light/30"
                  }`}
                >
                  London Showroom Suite Meeting
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Date Input */}
              <div className="space-y-1">
                <label className="block text-xs uppercase tracking-wider text-gold-light font-mono">Select Vetting Date *</label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  min="2026-05-26" // Limit to future dates relative to user's metadata 2026-05-25
                  className="w-full bg-luxury-black/50 border border-luxury-gray-dark py-2 px-3 rounded text-sm text-white focus:outline-none focus:border-gold-base cursor-pointer"
                />
              </div>

              {/* Time Slots Picker */}
              <div className="space-y-1">
                <label className="block text-xs uppercase tracking-wider text-gold-light font-mono">Preferred Slot *</label>
                <div className="flex flex-wrap gap-2">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTime(slot)}
                      className={`py-1.5 px-3 border text-xs font-mono rounded transition ${
                        time === slot
                          ? "border-gold-base bg-gold-dark/20 text-white"
                          : "border-luxury-gray-dark bg-transparent text-luxury-gray-light hover:border-gold-light/20"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
                {/* Hold selected time value to pass required validation */}
                <input type="hidden" required name="bookingTime" value={time} />
              </div>
            </div>

            {/* Special Aesthetic Details */}
            <div className="space-y-1">
              <label className="block text-xs uppercase tracking-wider text-gold-light font-mono">Sartorial & Architectural Sourcing Objectives</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="List room dimensions, wedding dates, or silhouette preferences..."
                rows={3}
                className="w-full bg-luxury-black/50 border border-luxury-gray-dark py-2 px-3 rounded text-sm text-white placeholder-white/20 focus:outline-none focus:border-gold-base"
              />
            </div>

            {/* Submit Vetting Trigger */}
            <div className="pt-2 text-center">
              <button
                type="submit"
                disabled={loading || !time}
                className="px-8 py-3 bg-gold-base text-luxury-black font-mono text-xs uppercase tracking-widest hover:bg-gold-light font-semibold transition inline-flex items-center gap-2 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {loading ? "Vetting Details..." : !time ? "Select Time Slot First" : "Submit Consultation Details"}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
