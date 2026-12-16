import React from 'react';
import {
  Calendar,
  PlayCircle,
  ShieldCheck,
  Users,
  Star,
  Gem,
} from 'lucide-react';

function ZodiacGlowBackdrop() {
  return (
    <svg
      viewBox="0 0 420 420"
      className="w-full h-full opacity-55 animate-[spin_90s_linear_infinite]"
      fill="none"
    >
      <circle cx="210" cy="210" r="196" stroke="#e8bd6a" strokeWidth="1.2" strokeDasharray="4 4" />
      <circle cx="210" cy="210" r="168" stroke="#e8bd6a" strokeWidth="1.5" />
      <circle cx="210" cy="210" r="128" stroke="#e8bd6a" strokeWidth="1" opacity="0.7" />
      <circle cx="210" cy="210" r="76" stroke="#e8bd6a" strokeWidth="1" opacity="0.5" />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const x1 = 210 + Math.cos(angle) * 76;
        const y1 = 210 + Math.sin(angle) * 76;
        const x2 = 210 + Math.cos(angle) * 196;
        const y2 = 210 + Math.sin(angle) * 196;
        return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#e8bd6a" strokeWidth="0.9" opacity="0.6" />;
      })}
    </svg>
  );
}

export default function HeroSection({ onOpenBooking, onOpenVideo }) {
  return (
    <section
      id="top"
      className="relative w-full hero-bg-gradient text-[#fbf0dc] overflow-hidden pt-5 pb-8 lg:pt-10 lg:pb-24"
    >
      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 relative z-10">
        {/* ================= DESKTOP HERO (lg+) ================= */}
        <div className="hidden lg:grid lg:grid-cols-12 items-center gap-6">
          <div className="col-span-7 space-y-5">
            <p className="text-[11.5px] font-sans tracking-[0.26em] text-gold-300 uppercase">
              Reiki Master &nbsp;•&nbsp; Tantra &nbsp;•&nbsp; Vastu &nbsp;•&nbsp; Vedic Astrology
            </p>

            <h1 className="font-serif text-[56px] xl:text-[62px] leading-[1.06] font-semibold text-gold-grad">
              Guidance for
              <br />
              Your Next 365 Days
            </h1>

            <p className="font-sans text-[16px] leading-relaxed text-[#ecdcc4]/90 max-w-[470px]">
              Personalised astrology, Vastu and spiritual solutions for clarity, growth and a more aligned life.
            </p>

            <div className="flex items-center gap-4 pt-1">
              <button
                type="button"
                onClick={() => onOpenBooking('1-Year Kundli Analysis')}
                className="btn-gold inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-[14px] font-sans font-semibold"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Consultation →</span>
              </button>

              <button
                type="button"
                onClick={onOpenVideo}
                className="inline-flex items-center gap-2 rounded-full border border-gold-300/60 bg-black/25 px-6 py-3 text-[14px] font-sans text-gold-100 hover:bg-white/10 transition-colors"
              >
                <PlayCircle className="w-4 h-4 text-gold-300" />
                <span>Watch Introduction</span>
              </button>
            </div>

            {/* 4 Trust Badges Row */}
            <div className="grid grid-cols-4 gap-3 pt-4 max-w-[560px]">
              {[
                { icon: ShieldCheck, top: 'Trusted', bottom: 'Guidance' },
                { icon: Users, top: '1,500+', bottom: 'Consultations' },
                { icon: Star, top: '4.9/5', bottom: 'Client Rating' },
                { icon: Gem, top: 'Personalised', bottom: '& Practical' },
              ].map(({ icon: Icon, top, bottom }) => (
                <div key={top} className="flex items-center gap-2">
                  <Icon className="w-5 h-5 text-gold-300 shrink-0" />
                  <div className="text-[11.5px] leading-tight text-[#ead7ba]">
                    <div className="font-semibold text-gold-100">{top}</div>
                    <div className="opacity-85">{bottom}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Swathi Portrait over Golden Zodiac Wheel + Signature */}
          <div className="col-span-5 relative flex items-end justify-center min-h-[380px]">
            {/* <div className="absolute -top-6 right-4 w-[360px] h-[360px] pointer-events-none">
              <ZodiacGlowBackdrop />
            </div> */}

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] pointer-events-none">
  {/* <ZodiacGlowBackdrop /> */}
</div>

            <img
              src="/assets/swathi-hero.png"
              alt="Swathi — Vedic Astrologer, Vastu Consultant, Reiki & Tantra Practitioner"
              className="relative z-10 w-[340px] xl:w-[370px] h-auto object-contain drop-shadow-[0_14px_30px_rgba(0,0,0,0.65)]"
            />

            {/* Cursive Signature Overlay */}
            <div className="absolute bottom-2 right-0 z-20 text-right bg-gradient-to-l from-[#1d0409]/90 via-[#1d0409]/70 to-transparent pl-6 pr-2 py-2 rounded-lg">
              <div className="font-signature text-[38px] leading-none text-gold-200">Swathi</div>
              <div className="text-[9.5px] tracking-[0.16em] uppercase text-gold-200/85 leading-snug mt-1">
                Reiki &amp; Tantra Master
                <br />
                Vastu Consultant
                <br />
                Vedic Astrologer
              </div>
            </div>
          </div>
        </div>

        {/* ================= MOBILE HERO (< lg) ================= */}
        <div className="lg:hidden relative">
          <p className="text-[10.5px] font-sans tracking-[0.22em] text-gold-300 uppercase mb-3">
            Vedic Astrology &nbsp;•&nbsp; Vastu &nbsp;•&nbsp; Reiki &nbsp;•&nbsp; Tantra
          </p>

          <div className="grid grid-cols-12 items-start gap-2">
            <div className="col-span-7 relative z-20 space-y-3">
              <h1 className="font-serif italic text-[32px] sm:text-[40px] leading-[1.05] font-semibold text-gold-grad">
                Guidance for
                <br />
                Your Next
                <br />
                <span className="text-[38px] sm:text-[46px]">365 Days</span>
              </h1>
              {/* Gold decorative underline swoosh */}
              <div className="h-[3px] w-36 rounded-full bg-gradient-to-r from-gold-300 via-gold-200 to-transparent" />

              <p className="font-sans text-[13px] leading-relaxed text-[#ecdcc4]/90 pr-2">
                Personalised astrology, Vastu and spiritual solutions for a more aligned life.
              </p>

              <button
                type="button"
                onClick={() => onOpenBooking('1-Year Kundli Analysis')}
                className="btn-gold inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-sans font-semibold whitespace-nowrap"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Consultation →</span>
              </button>
            </div>

            {/* Right: Swathi Cutout over Zodiac Wheel */}
            {/* <div className="col-span-5 relative flex flex-col items-end -mt-3 -mr-2">
              <div className="absolute -top-4 -right-6 w-[210px] h-[210px] pointer-events-none">
                <ZodiacGlowBackdrop />
              </div>
              <img
                src="/assets/swathi-hero.png"
                alt="Swathi — Vedic Astrologer"
                className="relative z-10 w-[185px] sm:w-[220px] h-auto object-contain"
              />
              <div className="relative z-20 -mt-5 text-right pr-1">
                <div className="font-signature text-[28px] leading-none text-gold-200">Swathi</div>
                <div className="text-[8px] tracking-[0.14em] uppercase text-gold-200/85 leading-tight mt-0.5">
                  Vedic Astrologer
                  <br />
                  Vastu Consultant
                  <br />
                  Reiki Practitioner
                </div>
              </div>
            </div> */}

            {/* Right: Swathi Cutout centered over Zodiac Wheel */}
<div className="col-span-5 relative flex flex-col items-center -mt-3 -mr-2">

  {/* Centered Zodiac Wheel */}
  <div className="absolute top-[90px] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[210px] h-[210px] pointer-events-none">
    {/* <ZodiacGlowBackdrop /> */}
  </div>

  {/* Swathi Portrait */}
  <img
    src="/assets/swathi-hero.png"
    alt="Swathi — Vedic Astrologer"
    className="relative z-10 w-[185px] sm:w-[220px] h-auto object-contain"
  />

  <div className="relative z-20 -mt-5 text-right pr-1">
    <div className="font-signature text-[28px] leading-none text-gold-200">
      Swathi
    </div>
    <div className="text-[8px] tracking-[0.14em] uppercase text-gold-200/85 leading-tight mt-0.5">
      Vedic Astrologer
      <br />
      Vastu Consultant
      <br />
      Reiki Practitioner
    </div>
  </div>

</div>
          </div>
        </div>
      </div>
    </section>
  );
}
