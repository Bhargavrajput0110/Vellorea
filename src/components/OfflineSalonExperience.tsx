import React, { useState } from 'react';
import { MapPin, Clock, Phone, Wine, Calendar, CheckCircle2, Navigation } from 'lucide-react';
import { BorderBeam } from './magicui/BorderBeam';
import { ShimmerButton } from './magicui/ShimmerButton';
import confetti from 'canvas-confetti';

interface OfflineSalonExperienceProps {
  onOpenConsultationModal: () => void;
}

export const OfflineSalonExperience: React.FC<OfflineSalonExperienceProps> = ({
  onOpenConsultationModal,
}) => {
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [service, setService] = useState('Wedding Flowers Consultation');

  const handleSubmitVisit = (e: React.FormEvent) => {
    e.preventDefault();
    confetti({
      particleCount: 45,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#BFA175', '#D8C3A3', '#151413'],
    });
    setBookingSuccess(true);
  };

  return (
    <section id="visit-shop" className="py-24 bg-[#151413] text-[#FBF9F5] relative overflow-hidden border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-white/15 pb-8 mb-16 gap-6">
          <div className="space-y-2">
            <span className="text-[10px] tracking-mega-wide uppercase text-[#BFA175] font-sans font-medium block">
              Offline Flower Shop · Paris VIII
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-white font-normal tracking-wide">
              Visit Our Flower Shop
            </h2>
          </div>

          <div className="max-w-sm">
            <p className="font-serif italic text-base text-white/70 leading-relaxed">
              Step inside our flower shop in person to touch handmade Italian velvet boxes, smell fresh roses, and talk about custom bouquets or wedding flowers.
            </p>
          </div>
        </div>

        {/* 2-Column Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Store Photos & Info */}
          <div className="lg:col-span-6 space-y-6">
            <div className="relative rounded-2xl overflow-hidden border border-white/15 shadow-2xl aspect-[4/3] bg-black">
              <img
                src="https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=1200&q=85"
                alt="Vellorea Flower Shop Interior"
                className="w-full h-full object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />

              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                <span className="text-[10px] uppercase tracking-widest text-[#BFA175] font-sans">
                  The Offline Flower Shop
                </span>
                <p className="font-serif italic text-lg font-light text-white/90">
                  « A warm space filled with fresh morning blooms, stone vases, and friendly florists. »
                </p>
              </div>
            </div>

            {/* Practical Coordinates */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-xl bg-[#1C1A19] border border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-[#BFA175]">
                  <MapPin className="w-4 h-4" />
                  <span className="text-xs uppercase tracking-widest font-sans font-medium">
                    Store Address
                  </span>
                </div>
                <p className="font-serif text-xs text-white/80 leading-relaxed">
                  Pavillon 14, Rue de la Paix
                  <br />
                  Carriage Courtyard / Free Customer Parking
                  <br />
                  <span className="text-[#BFA175]/80">Paris VIII, France</span>
                </p>
              </div>

              <div className="p-5 rounded-xl bg-[#1C1A19] border border-white/10 space-y-2">
                <div className="flex items-center gap-2 text-[#BFA175]">
                  <Clock className="w-4 h-4" />
                  <span className="text-xs uppercase tracking-widest font-sans font-medium">
                    Opening Hours
                  </span>
                </div>
                <p className="font-serif text-xs text-white/80 leading-relaxed">
                  Monday — Saturday: 09:00 — 19:30
                  <br />
                  <span className="text-[#BFA175]/80">Sunday: Open for Wedding Appointments</span>
                </p>
              </div>
            </div>

          </div>

          {/* Right Column: Reservation Form */}
          <div className="lg:col-span-6 bg-[#1C1A19] rounded-2xl border border-white/10 p-8 sm:p-10 shadow-2xl relative overflow-hidden">
            {/* Magic UI Border Beam */}
            <BorderBeam size={220} duration={10} colorFrom="#BFA175" colorTo="#EAE4D9" />
            
            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2 text-[#BFA175] text-xs font-serif italic">
                <Wine className="w-4 h-4" />
                <span>Complimentary Drink & Flower Consultation</span>
              </div>
              <h3 className="font-display text-3xl font-normal text-white">
                Book A Shop Visit
              </h3>
              <p className="text-xs text-white/70 leading-relaxed font-light font-sans">
                Meet with our head florist in person to plan wedding flowers, gifts, or flower styling for your home.
              </p>
            </div>

            {bookingSuccess ? (
              <div className="p-8 rounded-xl bg-[#151413] border border-[#BFA175] text-center space-y-4 animate-fade-in">
                <div className="w-12 h-12 rounded-full bg-[#BFA175]/20 text-[#BFA175] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="font-display text-2xl text-white">
                  Visit Request Received
                </h4>
                <p className="text-xs text-white/80 max-w-sm mx-auto font-serif leading-relaxed">
                  Thank you, {name}. We will contact you via WhatsApp or phone to confirm your visit time.
                </p>
                <button
                  onClick={() => setBookingSuccess(false)}
                  className="px-6 py-2 rounded-full bg-[#BFA175] text-[#151413] text-xs uppercase tracking-widest font-sans font-medium mt-2"
                >
                  Book Another Date
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitVisit} className="space-y-4">
                <div>
                  <label className="block text-[9px] uppercase tracking-wider text-[#BFA175] mb-1 font-sans">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sarah Jenkins"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg bg-[#151413] border border-white/20 text-xs text-white font-serif focus:outline-none focus:border-[#BFA175]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[9px] uppercase tracking-wider text-[#BFA175] mb-1 font-sans">
                      Phone / WhatsApp
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+33 6 12 34 56 78"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#151413] border border-white/20 text-xs text-white font-serif focus:outline-none focus:border-[#BFA175]"
                    />
                  </div>

                  <div>
                    <label className="block text-[9px] uppercase tracking-wider text-[#BFA175] mb-1 font-sans">
                      Date You Want To Visit
                    </label>
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg bg-[#151413] border border-white/20 text-xs text-white font-serif focus:outline-none focus:border-[#BFA175]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[9px] uppercase tracking-wider text-[#BFA175] mb-1 font-sans">
                    What are you looking for?
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg bg-[#151413] border border-white/20 text-xs text-white font-serif focus:outline-none focus:border-[#BFA175]"
                  >
                    <option value="Wedding Flowers Consultation">Wedding Flowers Consultation</option>
                    <option value="Custom Gift Bouquet">Custom Gift Bouquet</option>
                    <option value="Event / Dinner Party Flowers">Event / Dinner Party Flowers</option>
                    <option value="Home Flower Subscription">Home Flower Subscription</option>
                  </select>
                </div>

                <ShimmerButton
                  type="submit"
                  className="w-full mt-2"
                  shimmerColor="#BFA175"
                >
                  <Calendar className="w-4 h-4 text-[#BFA175]" />
                  <span>Book Shop Visit</span>
                </ShimmerButton>
              </form>
            )}

            {/* Quick links */}
            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/70 font-serif">
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 hover:text-[#BFA175] transition-colors"
              >
                <Navigation className="w-3.5 h-3.5 text-[#BFA175]" />
                <span>Open in Google Maps</span>
              </a>

              <a
                href="tel:+33140506070"
                className="flex items-center gap-1.5 hover:text-[#BFA175] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#BFA175]" />
                <span>Call Us: +33 1 40 50 60 70</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
