
import React from "react";

import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import DesktopSections from "../components/DesktopSections";
import MobileSections from "../components/MobileSections";

import SEO from "../components/SEO";
import { SEO_DATA } from "../data/seoData";

export default function Home({
  onOpenBooking,
  onOpenVideo,
  onOpenBlog,
}) {
  return (
    <>
      <SEO page={SEO_DATA.home} />

      <Navbar onOpenBooking={onOpenBooking} />

      <main>
        <HeroSection
          onOpenBooking={onOpenBooking}
          onOpenVideo={onOpenVideo}
        />

        <DesktopSections
          onOpenBooking={onOpenBooking}
        />

        <MobileSections
          onOpenBooking={onOpenBooking}
          onOpenBlog={onOpenBlog}
        />
      </main>
    </>
  );
}
