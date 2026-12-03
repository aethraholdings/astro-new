import React from 'react';
import {
  Video,
  Phone,
  Users,
  Award,
  Flower2,
  Star,
  Orbit,
  Home,
  Hand,
  Calendar,
  Flame,
  HeartHandshake,
  Zap,
  BarChart3,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { CONSULTATION_SERVICES, TESTIMONIALS } from '../data/siteData';

const ICON_MAP = {
  orbit: Orbit,
  rings: HeartHandshake,
  calendar: Calendar,
  home: Home,
  hand: Hand,
  lotus: Flower2,
  trishul: Flame,
};

export default function DesktopSections({ onOpenBooking }) {
  return (
    <div className="hidden lg:block bg-[#f7efe2] text-[#2b1112]">
      {/* 1. Overlapping Featured 2-Column Cards */}
      <section id="featured" className="relative z-20 mx-auto max-w-[1220px] px-6 -mt-16">
        <div className="grid grid-cols-2 gap-6">
          {/* Card 1: 1-Year Kundli Analysis */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#fbf4e7] to-[#f0dfc5] border border-[#e3caa3] shadow-xl flex items-center min-h-[210px]">
            <img
              src="/assets/kundli-wheel.png"
              alt="1-Year Kundli Wheel"
              className="w-[185px] h-full object-cover shrink-0"
            />
            <div className="p-6 flex flex-col justify-between gap-2.5">
              <span className="self-start rounded-full bg-gold-300/80 text-[#3c1110] px-3 py-0.5 text-[11px] font-sans font-semibold">
                Most Booked
              </span>
              <div>
                <h2 className="font-serif text-[30px] leading-[1.1] font-bold text-[#350d13]">
                  1-Year
                  <br />
                  Kundli Analysis
                </h2>
                <p className="mt-2 font-sans text-[12.5px] leading-relaxed text-[#5c3c32]">
                  A complete 12-month forecast with clear guidance on career, finance, relationships, health and key life events.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenBooking('1-Year Kundli Analysis')}
                className="btn-maroon self-start rounded-lg px-5 py-2 text-[12.5px] font-sans font-semibold mt-1"
              >
                Book Yearly Analysis →
              </button>
            </div>
          </div>

          {/* Card 2: Online Vastu Consultation */}
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#3d0a15] to-[#23050c] border border-gold-400/35 shadow-xl flex items-center min-h-[210px] text-[#f9ebd2]">
            <img
              src="/assets/vastu-art.png"
              alt="Online Vastu Blueprint"
              className="w-[195px] h-full object-cover shrink-0 opacity-90"
            />
            <div className="p-6 flex flex-col justify-between gap-3">
              <div>
                <h2 className="font-serif text-[30px] leading-[1.1] font-semibold text-gold-100">
                  Online
                  <br />
                  Vastu Consultation
                </h2>
                <p className="mt-2 font-sans text-[12.5px] leading-relaxed text-[#e8d5bc]/90">
                  Personalised Vastu analysis for home, office or business with practical, easy-to-implement solutions.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenBooking('Vastu Consultation')}
                className="btn-gold self-start rounded-lg px-5 py-2 text-[12.5px] font-sans font-semibold"
              >
                Book Vastu Consultation →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Explore Our Consultations (7 Cards linking to dedicated SEO Service Pages) */}
      <section id="services" className="mx-auto max-w-[1220px] px-6 pt-12 pb-8">
        <div className="text-center mb-7">
          <div className="flex items-center justify-center gap-4">
            <div className="h-[1px] w-28 bg-gradient-to-r from-transparent to-[#c8a375]" />
            <span className="w-2 h-2 rotate-45 border border-[#b68952]" />
            <h2 className="font-serif text-[32px] font-bold text-[#340d12]">
              Explore Our Consultations
            </h2>
            <span className="w-2 h-2 rotate-45 border border-[#b68952]" />
            <div className="h-[1px] w-28 bg-gradient-to-l from-transparent to-[#c8a375]" />
          </div>
          <p className="text-[13px] font-sans text-[#6b4d42] mt-1">
            Personalised sessions, in-depth analysis and practical remedies.
          </p>
        </div>

        <div className="grid grid-cols-7 gap-3">
          {CONSULTATION_SERVICES.map((srv) => {
            const Icon = ICON_MAP[srv.icon] || Orbit;
            return (
              <Link
                key={srv.id}
                to={srv.path}
                className={`group rounded-xl p-4 flex flex-col items-center justify-center text-center gap-2.5 border transition-all hover:-translate-y-1 ${
                  srv.featured
                    ? 'bg-gradient-to-b from-[#4a0d19] to-[#2e0710] border-[#4a0d19] text-gold-100 shadow-lg'
                    : 'bg-[#fbf6ec] border-[#e4d2b8] text-[#351114] hover:border-[#b68952] hover:shadow-md'
                }`}
              >
                <Icon
                  className={`w-7 h-7 ${
                    srv.featured ? 'text-gold-300' : 'text-[#9e6b3b] group-hover:text-[#5c1322]'
                  }`}
                />
                <div className="font-sans text-[12.5px] font-semibold leading-snug">
                  {srv.title}
                  {srv.subtitle && (
                    <span className="block text-[11px] font-normal opacity-80">{srv.subtitle}</span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. Consult Your Astrologer Your Way Banner */}
      <section className="mx-auto max-w-[1220px] px-6 py-4">
        <div className="rounded-xl bg-gradient-to-r from-[#2c060e] via-[#410b17] to-[#2c060e] px-7 py-5 flex items-center justify-between gap-4 text-[#f8ead2] shadow-lg">
          <div className="font-serif text-[22px] leading-tight font-semibold">
            Consult Your
            <br />
            Astrologer Your Way
          </div>

          <div className="h-9 w-[1px] bg-gold-300/25" />

          <div className="flex items-center gap-2.5 text-[13px] font-sans">
            <Video className="w-5 h-5 text-gold-300" />
            <div>
              <div className="font-semibold">Video Call</div>
              <div className="text-[11.5px] opacity-80">(Online)</div>
            </div>
          </div>

          <div className="h-9 w-[1px] bg-gold-300/25" />

          <div className="flex items-center gap-2.5 text-[13px] font-sans">
            <Phone className="w-5 h-5 text-gold-300" />
            <div>
              <div className="font-semibold">Phone Call</div>
              <div className="text-[11.5px] opacity-80">(All India)</div>
            </div>
          </div>

          <div className="h-9 w-[1px] bg-gold-300/25" />

          <div className="flex items-center gap-2.5 text-[13px] font-sans">
            <Users className="w-5 h-5 text-gold-300" />
            <div>
              <div className="font-semibold">In-Person</div>
              <div className="text-[11.5px] opacity-80">(Howrah)</div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenBooking('1-Year Kundli Analysis')}
            className="btn-gold rounded-lg px-6 py-2.5 text-[13px] font-sans font-semibold shrink-0"
          >
            Book Now →
          </button>
        </div>
      </section>

      {/* 4. About Swathi Split Section */}
      <section id="about" className="mx-auto max-w-[1220px] px-6 py-10">
        <div className="grid grid-cols-12 items-center gap-10">
          <div className="col-span-5">
            <div className="overflow-hidden rounded-2xl border-2 border-[#e0c7a2] shadow-xl bg-[#160408]">
              <img
                src="/assets/swathi-about.jpg"
                alt="Swathi — Vedic Astrologer & Vastu Consultant"
                className="w-full h-[310px] object-cover object-top"
              />
            </div>
          </div>

          <div className="col-span-7 space-y-4">
            <p className="text-[11.5px] font-sans tracking-[0.22em] uppercase text-[#8f5d32] font-semibold">
              About Swathi
            </p>
            <h2 className="font-serif text-[40px] leading-none font-bold text-[#340d12]">
              Meet Swathi
            </h2>
            <p className="font-sans text-[14px] leading-relaxed text-[#4f322a] max-w-xl">
              A Vedic Astrologer, Vastu Consultant and Reiki Practitioner with a deep-rooted understanding of traditional astrology and holistic sciences. My approach combines authentic knowledge, practical guidance and personalised solutions to help you navigate life with clarity and confidence.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-2 max-w-xl">
              <div className="flex items-center gap-2.5">
                <Award className="w-6 h-6 text-[#b27c3a] shrink-0" />
                <span className="text-[12px] font-sans font-medium text-[#3b1c18] leading-tight">
                  Years of Practice
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Flower2 className="w-6 h-6 text-[#b27c3a] shrink-0" />
                <span className="text-[12px] font-sans font-medium text-[#3b1c18] leading-tight">
                  Holistic &amp; Personalised Approach
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Users className="w-6 h-6 text-[#b27c3a] shrink-0" />
                <span className="text-[12px] font-sans font-medium text-[#3b1c18] leading-tight">
                  Trusted by 1,500+ Clients
                </span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/about-swathi/"
                className="inline-block rounded-lg border border-[#b68952] bg-[#fbf6ec] px-5 py-2 text-[13px] font-sans font-semibold text-[#3c1114] hover:bg-[#3c1114] hover:text-gold-100 transition-colors"
              >
                Know More About Me →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Trusted by People Across India Testimonials */}
      <section id="reviews" className="mx-auto max-w-[1220px] px-6 pb-12 pt-4">
        <div className="grid grid-cols-12 items-center gap-4">
          <div className="col-span-3 text-center px-2">
            <h3 className="font-serif text-[24px] leading-tight font-bold text-[#340d12]">
              Trusted by
              <br />
              People Across India
            </h3>
            <p className="text-[11.5px] font-sans text-[#6b4d42] mt-1.5">
              Real experiences, real guidance.
            </p>
          </div>

          <div className="col-span-9 grid grid-cols-3 gap-4">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="rounded-xl bg-[#fdf9f1] border border-[#e7d6bd] p-4 shadow-sm flex flex-col justify-between gap-3"
              >
                <p className="font-serif italic text-[14px] leading-relaxed text-[#40221c]">
                  “{t.quote}”
                </p>
                <div>
                  <div className="flex items-center gap-0.5 text-[#d99b38]">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                    ))}
                  </div>
                  <p className="text-[11.5px] font-sans font-semibold text-[#5b3b31] mt-1">
                    – {t.author}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Dark Cosmic Moonlit Footer CTA */}
      <footer id="contact" className="footer-cosmic-bg text-[#f9ebd2] py-10">
        <div className="mx-auto max-w-[1220px] px-6 flex items-center justify-between gap-8">
          <div className="space-y-2.5">
            <h2 className="font-serif text-[32px] font-semibold text-gold-100">
              Get Your Personalised Guidance Today
            </h2>
            <p className="font-sans text-[13px] text-[#e5d2b5]/85">
              Book a consultation for Yearly Kundli, Vastu or any area of your life.
            </p>
            <button
              type="button"
              onClick={() => onOpenBooking('1-Year Kundli Analysis')}
              className="btn-gold inline-flex items-center gap-2 rounded-lg px-6 py-2.5 text-[13.5px] font-sans font-semibold mt-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Your Consultation Now →</span>
            </button>
          </div>

          <div className="flex items-center gap-8 text-center">
            <div className="flex flex-col items-center gap-1.5">
              <Zap className="w-6 h-6 text-gold-300" />
              <span className="text-[12.5px] font-sans text-gold-100">Clarity</span>
            </div>
            <div className="h-10 w-[1px] bg-gold-300/25" />
            <div className="flex flex-col items-center gap-1.5">
              <BarChart3 className="w-6 h-6 text-gold-300" />
              <span className="text-[12.5px] font-sans text-gold-100">Better Decisions</span>
            </div>
            <div className="h-10 w-[1px] bg-gold-300/25" />
            <div className="flex flex-col items-center gap-1.5">
              <Flower2 className="w-6 h-6 text-gold-300" />
              <span className="text-[12.5px] font-sans text-gold-100">Long-Term Harmony</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
