import React from 'react';
import { MapPin, Phone, Video, MessageCircle, Calendar, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import PageFooter from '../components/PageFooter';
import { SEO_DATA } from '../data/seoData';
import { WHATSAPP_NUMBER } from '../data/siteData';

export default function ContactPage({ onOpenBooking }) {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Namaste Swathi, I would like to enquire about a consultation.'
  )}`;

  return (
    <>
      <SEO page={SEO_DATA.contact} />

      <main className="min-h-screen bg-[#f7efe2] text-[#2b1112]">
        <section className="hero-bg-gradient text-[#fbf0dc] py-16 px-5">
          <div className="mx-auto max-w-5xl text-center space-y-4">
            <p className="uppercase tracking-[0.25em] text-gold-300 text-xs">
              Get in Touch
            </p>
            <h1 className="font-serif text-4xl md:text-6xl font-semibold text-gold-grad">
              Contact ASTROSWATHI
            </h1>
            <p className="max-w-2xl mx-auto text-sm sm:text-base text-[#ecdcc4] leading-relaxed">
              Book an online consultation from anywhere in India or schedule an in-person visit in Howrah, West Bengal.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-5 py-14 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-[#fbf6ec] border border-[#e4d2b8] p-6 space-y-2.5">
              <MapPin className="w-7 h-7 text-[#5b0d1d]" />
              <h2 className="font-serif text-2xl font-bold text-[#350d13]">In-Person (Howrah)</h2>
              <p className="text-xs leading-relaxed text-[#594139]">
                Howrah, West Bengal, India. Exact chamber address and appointment slot shared upon booking confirmation.
              </p>
            </div>

            <div className="rounded-2xl bg-[#fbf6ec] border border-[#e4d2b8] p-6 space-y-2.5">
              <Video className="w-7 h-7 text-[#5b0d1d]" />
              <h2 className="font-serif text-2xl font-bold text-[#350d13]">Online (All India)</h2>
              <p className="text-xs leading-relaxed text-[#594139]">
                1-on-1 consultations via Google Meet / Zoom Video Call or Phone Call in English, Hindi, and Bengali.
              </p>
            </div>

            <div className="rounded-2xl bg-[#fbf6ec] border border-[#e4d2b8] p-6 space-y-2.5">
              <Clock className="w-7 h-7 text-[#5b0d1d]" />
              <h2 className="font-serif text-2xl font-bold text-[#350d13]">Consultation Hours</h2>
              <p className="text-xs leading-relaxed text-[#594139]">
                Monday – Saturday: 10:30 AM – 7:30 PM IST. Prior appointment required for all readings.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#350d13] text-[#fbf0dc] p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1.5 text-center md:text-left">
              <h2 className="font-serif text-3xl text-gold-200">Ready to Book Your Session?</h2>
              <p className="text-xs sm:text-sm text-[#e8d5bc]">
                Book directly online with instant UPI QR verification or message us on WhatsApp.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => onOpenBooking('1-Year Kundli Analysis')}
                className="btn-gold inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Consultation →</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-gold-300/60 bg-white/10 px-6 py-3 text-sm font-semibold text-gold-100 hover:bg-white/20 transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-gold-300" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>

          <div>
            <Link to="/" className="text-[#7a232e] text-sm font-semibold hover:underline">
              ← Back to Home
            </Link>
          </div>
        </section>
      </main>

      <PageFooter onOpenBooking={onOpenBooking} />
    </>
  );
}
