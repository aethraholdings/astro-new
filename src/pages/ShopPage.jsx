import React from 'react';
import { QrCode, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import PageFooter from '../components/PageFooter';
import { SEO_DATA } from '../data/seoData';
import { STORE_ITEMS } from '../data/siteData';

export default function ShopPage({ onOpenBooking }) {
  return (
    <>
      <SEO page={SEO_DATA.shop} />

      <main className="min-h-screen bg-[#f7efe2] text-[#2b1112]">
        <section className="hero-bg-gradient text-[#fbf0dc] py-16 px-5">
          <div className="mx-auto max-w-5xl text-center space-y-4">
            <p className="uppercase tracking-[0.25em] text-gold-300 text-xs">
              Sacred Store
            </p>
            <h1 className="font-serif text-4xl md:text-6xl font-semibold text-gold-grad">
              Energized Crystals &amp; Remedies
            </h1>
            <p className="max-w-2xl mx-auto text-sm sm:text-base text-[#ecdcc4] leading-relaxed">
              Every crystal, yantra, and ritual kit is cleansed and personally energized before dispatch across India.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-14">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STORE_ITEMS.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl bg-[#fbf6ec] border border-[#e4d2b8] overflow-hidden shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-52 w-full bg-[#1b0409]">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-3 left-3 rounded-full bg-[#21050b]/85 border border-gold-300/40 px-3 py-0.5 text-[11px] font-semibold text-gold-200">
                      {item.category}
                    </span>
                  </div>
                  <div className="p-5 space-y-2">
                    <h2 className="font-serif text-2xl font-bold text-[#350d13] leading-snug">
                      {item.name}
                    </h2>
                    <p className="text-xs leading-relaxed text-[#594139]">
                      {item.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-2 border-t border-[#ead9be]">
                  <span className="font-sans text-lg font-bold text-[#350d13]">
                    ₹{item.price.toLocaleString('en-IN')}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenBooking(item.name)}
                    className="btn-maroon inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
                  >
                    <QrCode className="w-3.5 h-3.5" />
                    <span>Order via UPI</span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-2xl bg-[#fbf6ec] border border-[#e4d2b8] p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-[#b27c3a] shrink-0" />
              <p className="text-sm text-[#4f322a]">
                Not sure which crystal or remedy suits your Kundli? Book a quick guidance session first.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenBooking('Vedic Astrology')}
              className="btn-gold rounded-full px-5 py-2 text-xs font-semibold shrink-0"
            >
              Ask Swathi →
            </button>
          </div>

          <div className="mt-8">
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
