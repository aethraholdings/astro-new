import React, { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';

const STORAGE_KEY = 'astroswathi_promo_seen';

export default function PromoPopup({ onConsult, delayMs = 2500 }) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef(null);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY)) return;
    } catch {
      // Ignore if sessionStorage is unavailable
    }

    const timer = setTimeout(() => setOpen(true), delayMs);
    return () => clearTimeout(timer);
  }, [delayMs]);

  useEffect(() => {
    if (open) {
      dialogRef.current?.focus({ preventScroll: true });
    }
  }, [open]);

  const handleClose = () => {
    setOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  };

  const handleConsult = () => {
    handleClose();
    onConsult?.('First Consultation (FREE)');
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      handleClose();
    }
  };

  if (!open) return null;

  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-labelledby="promo-popup-title"
      onKeyDown={handleKeyDown}
      onClick={handleClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/65 backdrop-blur-[2px] p-4 outline-none"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[440px] rounded-2xl bg-[#fffdf9] shadow-2xl overflow-hidden border border-[#e8d6bc]"
      >
        <div className="p-3 pb-0">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#1b0409]">
            <img
              src="/assets/promo-popup.png"
              alt="Online consultation with Swathi"
              className="w-full h-full object-cover object-top"
            />
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close offer popup"
              className="absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-lg bg-white/95 text-[#2c1112] shadow-md hover:bg-white transition-colors"
            >
              <X className="w-4 h-4 stroke-[2.2]" />
            </button>
          </div>
        </div>

        <div className="px-6 pt-5 pb-6 text-center font-sans">
          <h2
            id="promo-popup-title"
            className="text-[19px] sm:text-[21px] font-medium text-[#2c1112] leading-snug"
          >
            Get First Consultation
          </h2>

          <p className="mt-1 text-[42px] sm:text-[48px] font-extrabold leading-none tracking-wide text-[#d91b38]">
            FREE
          </p>

          <button
            type="button"
            onClick={handleConsult}
            className="btn-gold mt-5 w-full rounded-xl py-3.5 text-[15px] font-bold tracking-[0.06em] uppercase"
          >
            Consult Now
          </button>

          <p className="mt-3 text-[11.5px] text-[#6b5a55]">
            * Valid for first consultation
          </p>
        </div>
      </div>
    </div>
  );
}