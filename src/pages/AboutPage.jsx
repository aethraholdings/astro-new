import React from 'react';
import { Award, Flower2, Users, MapPin, Globe, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import PageFooter from '../components/PageFooter';
import { SEO_DATA } from '../data/seoData';

export default function AboutPage({ onOpenBooking }) {
  return (
    <>
      <SEO page={SEO_DATA.about} />

      <main className="min-h-screen bg-[#f7efe2] text-[#2b1112]">
        <section className="hero-bg-gradient text-[#fbf0dc] py-16 px-5">
          <div className="mx-auto max-w-5xl text-center space-y-4">
            <p className="uppercase tracking-[0.25em] text-gold-300 text-xs">
              About Swathi
            </p>
            <h1 className="font-serif text-4xl md:text-6xl font-semibold text-gold-grad">
              Beyond Everything, Within Everything
            </h1>
            <p className="max-w-2xl mx-auto text-sm sm:text-base text-[#ecdcc4] leading-relaxed">
              Vedic Astrologer, Vastu Consultant, Reiki Practitioner &amp; Tantra Guide — offering grounded, compassionate guidance in Howrah and across India.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-5 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
            <div className="md:col-span-5">
              <div className="overflow-hidden rounded-2xl border-2 border-[#e0c7a2] shadow-xl bg-[#160408]">
                <img
                  src="/assets/swathi-about.jpg"
                  alt="Swathi — Vedic Astrologer & Vastu Consultant"
                  className="w-full h-[360px] object-cover object-top"
                />
              </div>
            </div>

            <div className="md:col-span-7 space-y-4">
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#340d12]">
                Meet Swathi
              </h2>
              <p className="font-sans text-sm sm:text-[15px] leading-relaxed text-[#4f322a]">
                ASTROSWATHI was founded with a simple conviction: traditional Indian sciences—Jyotish, Vastu Shastra, Reiki, and sacred Tantra—should bring clarity, calm, and practical direction rather than fear or superstition.
              </p>
              <p className="font-sans text-sm sm:text-[15px] leading-relaxed text-[#4f322a]">
                Every consultation begins with careful listening and an individualized study of your birth chart or living space, translating classical principles into actionable steps you can apply with confidence.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3">
                <div className="rounded-xl bg-[#fbf6ec] border border-[#e4d2b8] p-3.5 flex items-center gap-3">
                  <Award className="w-6 h-6 text-[#b27c3a] shrink-0" />
                  <span className="text-xs font-semibold text-[#3b1c18]">Years of Dedicated Practice</span>
                </div>
                <div className="rounded-xl bg-[#fbf6ec] border border-[#e4d2b8] p-3.5 flex items-center gap-3">
                  <Flower2 className="w-6 h-6 text-[#b27c3a] shrink-0" />
                  <span className="text-xs font-semibold text-[#3b1c18]">Holistic &amp; Practical Remedies</span>
                </div>
                <div className="rounded-xl bg-[#fbf6ec] border border-[#e4d2b8] p-3.5 flex items-center gap-3">
                  <Users className="w-6 h-6 text-[#b27c3a] shrink-0" />
                  <span className="text-xs font-semibold text-[#3b1c18]">Trusted by 1,500+ Clients</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-3">
                <button
                  type="button"
                  onClick={() => onOpenBooking('1-Year Kundli Analysis')}
                  className="btn-maroon inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book a Consultation with Swathi →</span>
                </button>
                <Link to="/" className="text-sm font-semibold text-[#7a232e] hover:underline">
                  ← Back to Home
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-[#fbf6ec] border border-[#e4d2b8] p-6 space-y-2">
              <div className="flex items-center gap-2 text-[#5b0d1d] font-bold text-sm">
                <MapPin className="w-4 h-4" /> In-Person Consultations — Howrah
              </div>
              <p className="text-sm text-[#594139] leading-relaxed">
                Private, unhurried face-to-face sessions in Howrah, West Bengal for personal Kundli readings, palmistry, and Vastu floor-plan reviews.
              </p>
            </div>
            <div className="rounded-2xl bg-[#fbf6ec] border border-[#e4d2b8] p-6 space-y-2">
              <div className="flex items-center gap-2 text-[#5b0d1d] font-bold text-sm">
                <Globe className="w-4 h-4" /> Online Consultations — Across India
              </div>
              <p className="text-sm text-[#594139] leading-relaxed">
                Connect via Video Call or Phone Call from Kolkata, Mumbai, Bangalore, Delhi, or anywhere in India with digital chart notes included.
              </p>
            </div>
          </div>
        </section>
      </main>

      <PageFooter onOpenBooking={onOpenBooking} />
    </>
  );
}
