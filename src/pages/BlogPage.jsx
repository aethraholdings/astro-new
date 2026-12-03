import React from 'react';
import { BookOpen, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import PageFooter from '../components/PageFooter';
import { SEO_DATA } from '../data/seoData';
import { BLOG_POSTS } from '../data/siteData';

export default function BlogPage({ onOpenBooking }) {
  return (
    <>
      <SEO page={SEO_DATA.blog} />

      <main className="min-h-screen bg-[#f7efe2] text-[#2b1112]">
        <section className="hero-bg-gradient text-[#fbf0dc] py-16 px-5">
          <div className="mx-auto max-w-5xl text-center space-y-4">
            <p className="uppercase tracking-[0.25em] text-gold-300 text-xs">
              Knowledge Centre
            </p>
            <h1 className="font-serif text-4xl md:text-6xl font-semibold text-gold-grad">
              Astrology, Vastu &amp; Spiritual Insights
            </h1>
            <p className="max-w-2xl mx-auto text-sm sm:text-base text-[#ecdcc4] leading-relaxed">
              Clear, accessible guides on Vedic astrology, Kundli reading, Vastu Shastra, and mindful spiritual living.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-5 py-14 space-y-10">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              id={post.id}
              className="rounded-2xl bg-[#fbf6ec] border border-[#e4d2b8] overflow-hidden shadow-md"
            >
              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-4 bg-[#1b0409]">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-56 md:h-full object-cover"
                  />
                </div>
                <div className="md:col-span-8 p-6 sm:p-8 space-y-3">
                  <div className="flex items-center gap-3 text-xs font-semibold text-[#8f5d32]">
                    <span className="inline-flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5" /> {post.category}
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {post.readTime}
                    </span>
                  </div>

                  <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#350d13]">
                    {post.title}
                  </h2>

                  {post.content.map((para, i) => (
                    <p key={i} className="text-sm leading-7 text-[#594139]">
                      {para}
                    </p>
                  ))}

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onOpenBooking('1-Year Kundli Analysis')}
                      className="btn-maroon rounded-full px-5 py-2 text-xs font-semibold"
                    >
                      Book a Personal Reading →
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}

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
