import React from "react";
import { Helmet } from "react-helmet-async";
import { BASE_URL } from "../data/seoData";

export default function SEO({ page }) {
  const canonicalUrl = `${BASE_URL}${page.path}`;

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "ASTROSWATHI",
    url: BASE_URL,
    image: `${BASE_URL}/assets/swathi-about.jpg`,
    description: page.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Howrah",
      addressRegion: "West Bengal",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "City", name: "Howrah" },
      { "@type": "City", name: "Kolkata" },
      { "@type": "Country", name: "India" },
    ],
    priceRange: "₹399 - ₹1799",
  };

  return (
    <Helmet>
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <meta name="keywords" content={page.keyword} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content="website" />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:image" content={`${BASE_URL}/assets/swathi-about.jpg`} />

      <meta name="robots" content="index, follow" />
      <script type="application/ld+json">{JSON.stringify(schemaData)}</script>
    </Helmet>
  );
}
