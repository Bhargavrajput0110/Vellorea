import React, { useState } from 'react';
import { X, Calendar, Wine, CheckCircle2, Clock, MapPin, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '14:00',
    type: 'Bespoke Matrimonial & Grand Ceremony',
    notes: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    confetti({
      particleCount: 50,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#C5A880', '#DFCCA6', '#E8C6BC', '#441421'],
    });
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#0E1412]/80 backdrop-blur-md transition-opacity"
      />

      <div className="relative w-full max-w-xl bg-[#FAF7F2] rounded-3xl border border-[#C5A880]/40 shadow-2xl p-6 sm:p-10 z-10 my-auto animate-slide-up">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-[#121816]/10 hover:bg-[#121816] text-[#121816] hover:text-white transition-colors"
          aria-label="Close"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-14 h-14 rounded-full bg-[#C5A880]/20 border border-[#C5A880] text-[#9A7D56] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#9A7D56] font-sans font-medium block">
              Reservation Confirmed
            </span>
            <h3 className="font-editorial text-3xl font-light text-[#121816]">
              We Await Your Presence, {formData.name}
            </h3>
            <p className="font-sans text-xs text-[#76877D] font-light max-w-sm mx-auto leading-relaxed">
              Your VIP private salon appointment has been reserved for {formData.date} at {formData.time}. 
              Our Concierge will reach out via WhatsApp with carriage arrival directions and vintage champagne pairing notes.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="mt-4 px-8 py-3 rounded-full bg-[#121816] text-[#FAF7F2] text-xs uppercase tracking-widest font-sans"
            >
              Return to Atelier
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2 mb-4">
              <div className="flex items-center gap-2 text-xs font-serif italic text-[#9A7D56]">
                <Wine className="w-4 h-4 text-[#C5A880]" />
                <span>Private Atelier VIP Salon Experience</span>
              </div>
              <h3 className="font-editorial text-3xl font-light text-[#121816]">
                Schedule Private Consultation
              </h3>
              <p className="text-xs text-[#76877D] font-light leading-relaxed">
                Experience our offline salon, sample live floral stems, and collaborate directly with our Creative Director.
              </p>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#121816] mb-1 font-sans">
                Full Name & Title
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Countess Camille Beaumont"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#C5A880]/30 text-xs text-[#121816] font-serif focus:outline-none focus:border-[#C5A880]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-[#121816] mb-1 font-sans">
                  Phone / WhatsApp
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+1 (555) 019-2834"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#C5A880]/30 text-xs text-[#121816] font-serif focus:outline-none focus:border-[#C5A880]"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider text-[#121816] mb-1 font-sans">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="patron@estate.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#C5A880]/30 text-xs text-[#121816] font-serif focus:outline-none focus:border-[#C5A880]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] uppercase tracking-wider text-[#121816] mb-1 font-sans">
                  Desired Date
                </label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#C5A880]/30 text-xs text-[#121816] font-serif focus:outline-none focus:border-[#C5A880]"
                />
              </div>

              <div>
                <label className="block text-[10px] uppercase tracking-wider text-[#121816] mb-1 font-sans">
                  Time Slot
                </label>
                <select
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#C5A880]/30 text-xs text-[#121816] font-serif focus:outline-none focus:border-[#C5A880]"
                >
                  <option value="11:00">11:00 AM — Morning Champagne</option>
                  <option value="14:00">02:00 PM — Afternoon Salon</option>
                  <option value="16:30">04:30 PM — Golden Hour Consultation</option>
                  <option value="18:30">06:30 PM — Twilight Private View</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#121816] mb-1 font-sans">
                Nature of Appointment
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#C5A880]/30 text-xs text-[#121816] font-serif focus:outline-none focus:border-[#C5A880]"
              >
                <option value="Bespoke Matrimonial & Grand Ceremony">Bespoke Matrimonial & Grand Ceremony</option>
                <option value="Private Residence Floral Styling & Art Rotation">Private Residence Floral Styling & Art Rotation</option>
                <option value="Corporate / Luxury Brand Showcase Installation">Corporate / Luxury Brand Showcase Installation</option>
                <option value="Private Gifting / Haute Hatbox Commission">Private Gifting / Haute Hatbox Commission</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-wider text-[#121816] mb-1 font-sans">
                Vision & Special Requests (Optional)
              </label>
              <textarea
                rows={2}
                placeholder="Mention any specific floral preferences, color palettes, or venue details..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full px-4 py-2 rounded-xl bg-white border border-[#C5A880]/30 text-xs text-[#121816] font-serif focus:outline-none focus:border-[#C5A880] resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-[#121816] text-[#FAF7F2] border border-[#C5A880] text-xs uppercase tracking-[0.2em] font-medium font-sans shadow-luxury hover:bg-[#1E2623] transition-all flex items-center justify-center gap-2 mt-4"
            >
              <Calendar className="w-4 h-4 text-[#C5A880]" />
              <span>Confirm Salon Appointment</span>
            </button>
          </form>
        )}

      </div>
    </div>
  );
};

