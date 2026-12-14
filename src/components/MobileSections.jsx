import React, { useState } from 'react';
import {
  Home,
  ArrowRight,
  Calendar,
  ShieldCheck,
  UserCheck,
  Star,
  ChevronLeft,
  ChevronRight,
  Zap,
  BarChart3,
  Flower2,
  MapPin,
  Phone,
  MessageCircle,
  Instagram,
  Youtube,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS, TESTIMONIALS } from '../data/siteData';
import { LotusMark } from './Navbar';

const WHATSAPP_NUMBER = '919800000000'; // Replace with Swathi's 10-digit WhatsApp number (keep 91 prefix)

export default function MobileSections({ onOpenBooking, onOpenBlog }) {
  const [reviewIdx, setReviewIdx] = useState(0);

  const visibleReviews = [
    TESTIMONIALS[reviewIdx % TESTIMONIALS.length],
    TESTIMONIALS[(reviewIdx + 1) % TESTIMONIALS.length],
  ];

  return (
    <div className="lg:hidden bg-gradient-to-b from-[#23050c] via-[#2c0711] to-[#1b0409] px-4 pb-8 space-y-5 text-[#fbf0dc]">
      {/* 1. Cream 1-Year Kundli Analysis Launch Offer Card */}
      <section
        id="featured-mobile"
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#fdf7ec] to-[#f2e2c8] p-5 text-[#2d0c10] shadow-xl border border-gold-300/40"
      >
        <img
          src="/assets/kundli-wheel.png"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute -right-10 top-4 w-44 h-44 object-contain opacity-25 mix-blend-multiply"
        />

        <div className="relative z-10 space-y-3">
          <div className="flex items-start justify-between">
            <h2 className="font-serif italic text-[28px] leading-[1.08] font-bold text-[#340b11]">
              1-Year
              <br />
              Kundli Analysis
            </h2>
            <span className="text-xs tracking-widest text-[#7a232e] font-bold">☽ ● ☾</span>
          </div>

          <p className="font-sans text-[13px] leading-snug text-[#4e2a23] max-w-[260px]">
            A complete 12-month personalised prediction and guidance for your next 365 days.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <span className="font-sans text-[22px] font-semibold text-[#5a2b29] line-through decoration-2">
              ₹999
            </span>
            <span className="rounded-full bg-[#5b0d1d] px-4 py-1 font-sans text-[22px] font-bold text-gold-100 shadow-md">
              ₹399
            </span>
            <span className="rounded-full bg-gradient-to-r from-[#f1c975] to-[#e4ab4d] px-3 py-1 font-sans text-[12px] font-bold text-[#330d0d]">
              Launch Offer
            </span>
          </div>

          <button
            type="button"
            onClick={() => onOpenBooking('1-Year Kundli Analysis')}
            className="btn-maroon w-full rounded-full py-3 font-sans text-[13.5px] font-semibold tracking-wide mt-1"
          >
            Get My 1-Year Kundli Analysis →
          </button>
        </div>
      </section>

      {/* 2. Online Vastu Consultation Compact Row */}
      <section
        id="vastu-mobile"
        onClick={() => onOpenBooking('Vastu Consultation')}
        role="button"
        tabIndex={0}
        className="rounded-2xl border border-gold-300/35 bg-[#2e0812]/90 px-4 py-4 flex items-center justify-between gap-3 shadow-lg active:scale-[0.99] transition-transform"
      >
        <div className="flex items-center gap-3.5">
          <div className="pr-3 border-r border-gold-300/25">
            <Home className="w-9 h-9 text-gold-200 stroke-[1.5]" />
          </div>
          <div>
            <h3 className="font-serif text-[20px] leading-tight font-semibold text-gold-100">
              Online Vastu Consultation
            </h3>
            <p className="font-sans text-[11.5px] text-[#e7d3b6]/85 mt-0.5">
              Personalised Vastu solutions for home, office or business.
            </p>
          </div>
        </div>
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full btn-gold">
          <ArrowRight className="w-4 h-4" />
        </span>
      </section>

      {/* 3. 3-Column Trust Strip */}
      <section className="grid grid-cols-3 divide-x divide-gold-300/25 py-1 text-center">
        <div className="px-2 flex flex-col items-center gap-1.5">
          <Calendar className="w-5 h-5 text-gold-300" />
          <span className="text-[11px] font-sans leading-tight text-gold-100/90">
            Personalised Guidance
          </span>
        </div>
        <div className="px-2 flex flex-col items-center gap-1.5">
          <ShieldCheck className="w-5 h-5 text-gold-300" />
          <span className="text-[11px] font-sans leading-tight text-gold-100/90">
            Trusted & Confidential
          </span>
        </div>
        <div className="px-2 flex flex-col items-center gap-1.5">
          <UserCheck className="w-5 h-5 text-gold-300" />
          <span className="text-[11px] font-sans leading-tight text-gold-100/90">
            Online & In-Person (Howrah)
          </span>
        </div>
      </section>

      {/* Mobile-Only About Swathi Card */}
      <section
        id="about-mobile"
        className="rounded-2xl bg-[#fbf3e5] p-4 text-[#2c1112] shadow-lg"
      >
        <div className="grid grid-cols-12 items-center gap-3.5">
          <div className="col-span-5">
            <img
              src="/assets/swathi-about.jpg"
              alt="Swathi — Vedic Astrologer"
              className="w-full h-[145px] sm:h-[170px] rounded-xl object-cover object-top shadow-sm"
            />
          </div>

          <div className="col-span-7 space-y-1.5">
            <p className="text-[10px] font-sans font-semibold tracking-[0.18em] uppercase text-[#5c2c23]">
              ABOUT SWATHI
            </p>
            <h3 className="font-serif text-[23px] sm:text-[26px] leading-none font-bold text-[#240a0d]">
              Meet <span className="italic text-[#6b0f22]">Swathi</span>
            </h3>
            <p className="font-sans text-[11.5px] sm:text-[12.5px] leading-snug text-[#3d1f19]">
              A Vedic Astrologer, Vastu Consultant and Reiki Practitioner with a deep-rooted understanding of traditional astrology.
            </p>
            <div className="pt-1.5">
              <Link
                to="/about-swathi/"
                className="inline-block text-center w-full sm:w-auto rounded-lg border border-[#b68952] bg-[#fdfaf4] px-3.5 py-1.5 font-sans text-[11.5px] font-semibold text-[#5b0d1d] hover:bg-[#5b0d1d] hover:text-gold-100 transition-colors"
              >
                Know More About Me →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Client Reviews & Testimonials Cream Card */}
      <section
        id="reviews-mobile"
        className="rounded-2xl bg-[#fbf3e5] p-4 text-[#2c1112] shadow-lg space-y-3"
      >
        <div className="flex items-center justify-center gap-2">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#c9a370]" />
          <h3 className="font-serif text-[19px] font-bold text-[#350d13] whitespace-nowrap">
            Client Reviews & Testimonials
          </h3>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#c9a370]" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {visibleReviews.map((rev) => (
            <div key={rev.id} className="flex items-start gap-3">
              <img
                src={rev.image}
                alt={rev.author}
                className="w-24 h-20 rounded-xl object-cover shrink-0 border border-[#dfc8a6]"
              />
              <div className="space-y-1">
                <p className="font-serif italic text-[12.5px] leading-snug text-[#3d1f19]">
                  “{rev.mobileQuote}”
                </p>
                <p className="text-[11px] font-sans font-semibold text-[#5b3b31]">
                  – {rev.author}
                </p>
                <div className="flex items-center gap-0.5 text-[#d99b38]">
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <Star key={idx} className="w-3 h-3 fill-current" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between pt-1">
          <button
            type="button"
            onClick={() => setReviewIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
            aria-label="Previous Review"
            className="h-7 w-7 rounded-full border border-[#cfa979] flex items-center justify-center text-[#5c2c23]"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-1.5">
            {TESTIMONIALS.map((t, idx) => (
              <span
                key={t.id}
                className={`h-2 w-2 rounded-full ${
                  idx === reviewIdx ? 'bg-[#5b0d1d]' : 'bg-[#d6b992]'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setReviewIdx((i) => (i + 1) % TESTIMONIALS.length)}
            aria-label="Next Review"
            className="h-7 w-7 rounded-full border border-[#cfa979] flex items-center justify-center text-[#5c2c23]"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 5. Latest from Our Blog Cream Card */}
      <section
        id="blog-mobile"
        className="rounded-2xl bg-[#fbf3e5] p-4 text-[#2c1112] shadow-lg space-y-3"
      >
        <div className="flex items-center justify-center gap-2">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#c9a370]" />
          <h3 className="font-serif text-[19px] font-bold text-[#350d13] whitespace-nowrap">
            Latest from Our Blog
          </h3>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#c9a370]" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {BLOG_POSTS.map((post) => (
            <button
              key={post.id}
              type="button"
              onClick={() => onOpenBlog(post)}
              className="flex items-center gap-2.5 text-left rounded-xl bg-[#fdfaf4] border border-[#e7d6bd] p-2 hover:border-[#b68952] transition-colors"
            >
              <img
                src={post.image}
                alt={post.title}
                className="w-16 h-16 rounded-lg object-cover shrink-0"
              />
              <div>
                <h4 className="font-sans text-[12px] font-bold leading-snug text-[#350d13]">
                  {post.title}
                </h4>
                <span className="inline-block mt-1 text-[11px] font-sans font-semibold text-[#7a232e]">
                  Read More →
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 6. Bottom Gold CTA Pill + Mobile Footer */}
      <footer className="pt-2 space-y-6">
        <button
          type="button"
          onClick={() => onOpenBooking('1-Year Kundli Analysis')}
          className="btn-gold w-full rounded-full py-3.5 inline-flex items-center justify-center gap-2.5 font-sans text-[15px] font-bold shadow-xl"
        >
          <Calendar className="w-4 h-4" />
          <span>Book Your Consultation Now →</span>
        </button>

        {/* 3 Value Pillars (Matches Desktop Footer) */}
        <div className="grid grid-cols-3 divide-x divide-gold-300/20 rounded-2xl border border-gold-300/20 bg-[#170308]/80 py-3.5 text-center">
          <div className="flex flex-col items-center gap-1 px-2">
            <Zap className="w-4 h-4 text-gold-300" />
            <span className="text-[11px] font-sans text-gold-100">Clarity</span>
          </div>
          <div className="flex flex-col items-center gap-1 px-2">
            <BarChart3 className="w-4 h-4 text-gold-300" />
            <span className="text-[11px] font-sans text-gold-100">Better Decisions</span>
          </div>
          <div className="flex flex-col items-center gap-1 px-2">
            <Flower2 className="w-4 h-4 text-gold-300" />
            <span className="text-[11px] font-sans text-gold-100">Long-Term Harmony</span>
          </div>
        </div>

        {/* 2-Column Navigation & Services */}
        <div className="grid grid-cols-2 gap-6 border-t border-gold-300/20 pt-5 text-left">
          <div className="space-y-2">
            <p className="text-[10.5px] font-sans font-bold uppercase tracking-[0.2em] text-gold-300">
              Consultations
            </p>
            <ul className="space-y-1.5 text-[12.5px] font-sans text-[#ecdcc4]/85">
              <li><Link to="/yearly-kundli-analysis/" className="hover:text-gold-200">1-Year Kundli Analysis</Link></li>
              <li><Link to="/vedic-astrology/" className="hover:text-gold-200">Vedic Astrology</Link></li>
              <li><Link to="/kundli-matching/" className="hover:text-gold-200">Kundli Matching</Link></li>
              <li><Link to="/vastu-consultation/" className="hover:text-gold-200">Vastu Consultation</Link></li>
              <li><Link to="/palmistry/" className="hover:text-gold-200">Palmistry (हस्तरेखा)</Link></li>
              <li><Link to="/reiki-healing/" className="hover:text-gold-200">Reiki & Tantra Puja</Link></li>
            </ul>
          </div>

          <div className="space-y-2">
            <p className="text-[10.5px] font-sans font-bold uppercase tracking-[0.2em] text-gold-300">
              Explore & Connect
            </p>
            <ul className="space-y-1.5 text-[12.5px] font-sans text-[#ecdcc4]/85">
              <li><Link to="/about-swathi/" className="hover:text-gold-200">About Swathi</Link></li>
              <li><Link to="/shop/" className="hover:text-gold-200">Sacred Store</Link></li>
              <li><Link to="/blog/" className="hover:text-gold-200">Knowledge Blog</Link></li>
              <li><Link to="/contact/" className="hover:text-gold-200">Contact & Howrah Visit</Link></li>
            </ul>

            <div className="pt-2 space-y-1 text-[11px] text-[#e5cfb0]/80">
              <p className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-gold-300 shrink-0" />
                <span>Howrah, West Bengal</span>
              </p>
              <p className="flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-gold-300 shrink-0" />
                <span>Video & Call (All India)</span>
              </p>
            </div>
          </div>
        </div>

        {/* WhatsApp + Social Row */}
        <div className="flex items-center justify-between gap-3 rounded-xl border border-gold-300/25 bg-[#2a0710] px-4 py-3">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              'Namaste Swathi, I would like to book a consultation.'
            )}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-xs font-sans font-semibold text-gold-100"
          >
            <MessageCircle className="w-4 h-4 text-gold-300" />
            <span>Chat on WhatsApp</span>
          </a>

          <div className="flex items-center gap-3 text-gold-200/85">
            <Link to="/contact/" aria-label="Instagram" className="hover:text-gold-100">
              <Instagram className="w-4 h-4" />
            </Link>
            <Link to="/contact/" aria-label="YouTube" className="hover:text-gold-100">
              <Youtube className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Brand Sign-Off & Legal Links */}
        <div className="border-t border-gold-300/15 pt-4 text-center space-y-2">
          <div className="inline-flex items-center gap-2">
            <LotusMark className="w-7 h-6" />
            <span className="font-display text-base tracking-[0.14em] text-gold-100 font-semibold">
              ASTROSWATHI<sup className="text-[9px] text-gold-300">®</sup>
            </span>
          </div>
          <p className="font-serif italic text-[11px] text-gold-200/75">
            — Beyond Everything, Within Everything —
          </p>
          <div className="flex justify-center gap-3 text-[10.5px] text-[#e5cfb0]/65">
            <Link to="/contact/" className="hover:text-gold-200">Privacy Policy</Link>
            <span>•</span>
            <Link to="/contact/" className="hover:text-gold-200">Terms & Refund Policy</Link>
          </div>
          <p className="text-[10px] text-[#e5cfb0]/50">
            © {new Date().getFullYear()} ASTROSWATHI. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}