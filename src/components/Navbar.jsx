import React, { useState } from 'react';
import {
  MapPin,
  Globe,
  Star,
  Calendar,
  Menu,
  X,
  ChevronDown,
  MessageCircle,
  Instagram,
  Youtube,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { WHATSAPP_NUMBER } from '../data/siteData';

export function LotusMark({ className = 'w-9 h-9' }) {
  return (
    <svg viewBox="0 0 64 46" fill="none" className={className}>
      <path
        d="M32 6C28 15 26 24 32 34C38 24 36 15 32 6Z"
        stroke="#e8bd6a"
        strokeWidth="2.2"
        fill="rgba(232,189,106,0.16)"
      />
      <path
        d="M32 34C22 28 17 19 18 11C25 14 29 22 32 34Z"
        stroke="#e8bd6a"
        strokeWidth="2"
        fill="rgba(232,189,106,0.10)"
      />
      <path
        d="M32 34C42 28 47 19 46 11C39 14 35 22 32 34Z"
        stroke="#e8bd6a"
        strokeWidth="2"
        fill="rgba(232,189,106,0.10)"
      />
      <path
        d="M32 35C18 35 9 29 6 20C14 21 23 26 32 35Z"
        stroke="#e8bd6a"
        strokeWidth="1.9"
      />
      <path
        d="M32 35C46 35 55 29 58 20C50 21 41 26 32 35Z"
        stroke="#e8bd6a"
        strokeWidth="1.9"
      />
      <path d="M14 40H50" stroke="#e8bd6a" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

const SERVICE_LINKS = [
  ['Vedic Astrology', '/vedic-astrology/'],
  ['1-Year Kundli Analysis', '/yearly-kundli-analysis/'],
  ['Kundli Matching', '/kundli-matching/'],
  ['Astrology Consultation', '/astrology-consultation/'],
  ['Palmistry', '/palmistry/'],
  ['Vastu Consultation', '/vastu-consultation/'],
  ['Reiki Healing', '/reiki-healing/'],
  ['Tantra Puja', '/tantra-puja/'],
];

export default function Navbar({ onOpenBooking }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const closeMenus = () => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
  };

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Namaste Swathi, I would like to book a consultation.'
  )}`;

  return (
    <header className="sticky top-0 z-40 w-full bg-[#21050b]/95 backdrop-blur-md border-b border-gold-400/20 text-[#f8ead2]">
      {/* Desktop Top Utility Bar */}
      <div className="hidden lg:block bg-[#180308] border-b border-gold-400/15 text-[11.5px] text-[#e5cfb0]">
        <div className="mx-auto max-w-[1220px] px-6 h-8 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-gold-300" />
              In-Person Consultation - Howrah
            </span>
            <span className="text-gold-400/30">|</span>
            <span className="inline-flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-gold-300" />
              Online Consultation - Across India
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <Star className="w-3.5 h-3.5 fill-gold-300 text-gold-300" />
              4.9/5 (500+ Consultations)
            </span>
            <span className="text-gold-400/30">|</span>
            <div className="flex items-center gap-2.5 text-gold-200/80">
              <Link to="/contact/" aria-label="Instagram" className="hover:text-gold-200">
                <Instagram className="w-3.5 h-3.5" />
              </Link>
              <Link to="/contact/" aria-label="YouTube" className="hover:text-gold-200">
                <Youtube className="w-3.5 h-3.5" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="hover:text-gold-200"
              >
                <MessageCircle className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Nav Row */}
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 h-16 lg:h-[72px] flex items-center justify-between gap-3">
        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle Menu"
          className="lg:hidden p-2 text-gold-100 hover:bg-white/5 rounded-lg"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        {/* Brand Logo */}
        <Link to="/" onClick={closeMenus} className="flex items-center gap-2.5 shrink-0">
          <LotusMark className="w-9 h-8 sm:w-11 sm:h-9" />
          <div className="leading-none">
            <div className="font-display text-lg sm:text-[22px] tracking-[0.12em] text-gold-100 font-semibold">
              ASTROSWATHI<sup className="text-[10px] ml-0.5 text-gold-300">®</sup>
            </div>
            <div className="font-serif italic text-[10px] sm:text-[11px] text-gold-200/80 tracking-wide mt-0.5">
              — Beyond Everything, Within Everything —
            </div>
          </div>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-5 text-[13px] font-sans text-[#f3e3c9]">
          <Link to="/" className="hover:text-gold-300 transition-colors">
            Home
          </Link>

          <Link to="/about-swathi/" className="hover:text-gold-300 transition-colors">
            About
          </Link>

          <div className="relative group py-2">
            <button type="button" className="inline-flex items-center gap-1 hover:text-gold-300 transition-colors">
              <span>Services</span>
              <ChevronDown className="w-3.5 h-3.5 text-gold-300" />
            </button>

            <div className="absolute left-0 top-full hidden group-hover:block bg-[#21050b] border border-gold-400/30 rounded-xl p-3 w-64 shadow-2xl">
              {SERVICE_LINKS.map(([name, url]) => (
                <Link
                  key={url}
                  to={url}
                  className="block px-3 py-2 rounded-lg hover:bg-white/5 hover:text-gold-300 transition-colors"
                >
                  {name}
                </Link>
              ))}
            </div>
          </div>

          <Link to="/shop/" className="hover:text-gold-300 transition-colors">
            Shop
          </Link>

          <Link to="/blog/" className="hover:text-gold-300 transition-colors">
            Blog
          </Link>

          <Link to="/contact/" className="hover:text-gold-300 transition-colors">
            Contact
          </Link>
        </nav>

        {/* Desktop Book CTA */}
        <button
          type="button"
          onClick={() => onOpenBooking('1-Year Kundli Analysis')}
          className="hidden lg:inline-flex items-center gap-2 btn-gold rounded-lg px-4 py-2 text-[13px] font-sans font-semibold"
        >
          <Calendar className="w-4 h-4" />
          <span>Book Consultation</span>
        </button>

        {/* Mobile WhatsApp / Quick Book Button */}
        <button
          type="button"
          onClick={() => onOpenBooking('1-Year Kundli Analysis')}
          aria-label="Quick Consultation Booking"
          className="lg:hidden flex h-10 w-10 items-center justify-center rounded-xl border border-gold-300/60 bg-[#2c0811] text-gold-200"
        >
          <MessageCircle className="w-5 h-5" />
        </button>
      </div>

      {/* Mobile Dropdown Menu (Uses React Router <Link> so it works on all pages!) */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-gold-400/20 bg-[#1a0409] px-5 py-4 space-y-2 text-sm font-sans text-gold-100 max-h-[82vh] overflow-y-auto">
          <Link to="/" onClick={closeMenus} className="block py-1.5 hover:text-gold-300">
            Home
          </Link>
          <Link to="/about-swathi/" onClick={closeMenus} className="block py-1.5 hover:text-gold-300">
            About Swathi
          </Link>

          <div>
            <button
              type="button"
              onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
              className="w-full flex items-center justify-between py-1.5 hover:text-gold-300"
            >
              <span>Consultations &amp; Services</span>
              <ChevronDown
                className={`w-4 h-4 text-gold-300 transition-transform ${
                  mobileServicesOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {mobileServicesOpen && (
              <div className="pl-3 mt-1 space-y-1.5 border-l border-gold-400/25 text-[13px] text-[#e5cfb0]">
                {SERVICE_LINKS.map(([name, url]) => (
                  <Link
                    key={url}
                    to={url}
                    onClick={closeMenus}
                    className="block py-1 hover:text-gold-200"
                  >
                    {name}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link to="/shop/" onClick={closeMenus} className="block py-1.5 hover:text-gold-300">
            Sacred Store (Shop)
          </Link>
          <Link to="/blog/" onClick={closeMenus} className="block py-1.5 hover:text-gold-300">
            Knowledge Centre (Blog)
          </Link>
          <Link to="/contact/" onClick={closeMenus} className="block py-1.5 hover:text-gold-300">
            Contact &amp; Howrah Address
          </Link>

          <button
            type="button"
            onClick={() => {
              closeMenus();
              onOpenBooking('1-Year Kundli Analysis');
            }}
            className="btn-gold w-full rounded-full py-2.5 font-semibold text-center mt-2"
          >
            Book a Consultation →
          </button>
        </div>
      )}
    </header>
  );
}
