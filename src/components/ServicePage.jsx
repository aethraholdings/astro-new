import React from "react";
import { Link } from "react-router-dom";
import SEO from "./SEO";
import PageFooter from "./PageFooter";

export default function ServicePage({
  seo,
  heading,
  subtitle,
  introduction,
  sections,
  onBook,
}) {
  return (
    <>
      <SEO page={seo} />

      <main className="min-h-screen bg-[#f7efe2] text-[#2b1112]">
        <section className="hero-bg-gradient text-[#fbf0dc] py-20 px-5">
          <div className="max-w-5xl mx-auto text-center">
            <p className="uppercase tracking-[0.25em] text-gold-300 text-xs mb-5">
              ASTROSWATHI
            </p>

            <h1 className="font-serif text-4xl md:text-6xl font-semibold text-gold-grad">
              {heading}
            </h1>

            <p className="max-w-2xl mx-auto mt-6 text-[#ecdcc4] leading-relaxed">
              {subtitle}
            </p>

            <button
              onClick={() => onBook(heading)}
              className="btn-gold rounded-full px-7 py-3 mt-8 font-semibold"
            >
              Book Your Consultation →
            </button>
          </div>
        </section>

        <section className="max-w-5xl mx-auto px-5 py-16">
          <div className="max-w-3xl mx-auto">
            <p className="text-lg leading-8 text-[#594139]">
              {introduction}
            </p>

            {sections.map((section, index) => (
              <section key={index} className="mt-12">
                <h2 className="font-serif text-3xl font-bold text-[#350d13] mb-4">
                  {section.title}
                </h2>
                <p className="leading-8 text-[#594139]">
                  {section.content}
                </p>
              </section>
            ))}

            <div className="mt-14 rounded-2xl bg-[#350d13] p-8 text-center text-[#fbf0dc]">
              <h2 className="font-serif text-3xl text-gold-200">
                Begin Your Journey with ASTROSWATHI
              </h2>
              <p className="mt-3 text-sm text-[#e8d5bc]">
                Book a personalised consultation online or in Howrah.
              </p>
              <button
                onClick={() => onBook(heading)}
                className="btn-gold rounded-full px-7 py-3 mt-6 font-semibold"
              >
                Book Now →
              </button>
            </div>

            <div className="mt-10">
              <Link
                to="/"
                className="text-[#7a232e] font-semibold hover:underline"
              >
                ← Back to Home
              </Link>
            </div>
          </div>
        </section>
      </main>

      <PageFooter onOpenBooking={onBook} />
    </>
  );
}
