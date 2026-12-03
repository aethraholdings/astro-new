import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar } from 'lucide-react';

export default function PageFooter({ onOpenBooking }) {
  return (
    <footer className="footer-cosmic-bg text-[#f9ebd2] py-10 px-5 border-t border-gold-400/20">
      <div className="mx-auto max-w-[1220px] flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left space-y-1.5">
          <div className="font-display text-xl tracking-[0.14em] text-gold-100">
            ASTROSWATHI<sup className="text-[10px] text-gold-300">®</sup>
          </div>
          <p className="text-xs text-[#e5d2b5]/80">
            In-Person Consultations in Howrah · Online Consultations Across India
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-5 text-xs font-sans text-gold-100/90">
          <Link to="/" className="hover:text-gold-300">Home</Link>
          <Link to="/about-swathi/" className="hover:text-gold-300">About</Link>
          <Link to="/yearly-kundli-analysis/" className="hover:text-gold-300">1-Year Kundli</Link>
          <Link to="/vastu-consultation/" className="hover:text-gold-300">Vastu</Link>
          <Link to="/shop/" className="hover:text-gold-300">Shop</Link>
          <Link to="/blog/" className="hover:text-gold-300">Blog</Link>
          <Link to="/contact/" className="hover:text-gold-300">Contact</Link>
        </div>

        <button
          type="button"
          onClick={() => onOpenBooking('1-Year Kundli Analysis')}
          className="btn-gold inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-sans font-semibold shrink-0"
        >
          <Calendar className="w-4 h-4" />
          <span>Book Consultation →</span>
        </button>
      </div>
    </footer>
  );
}
