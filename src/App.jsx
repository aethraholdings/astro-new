import PromoPopup from "./components/PromoPopup";
import React, { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";

import Home from "./pages/Home";
import ServicePages from "./pages/ServicePages";
import AboutPage from "./pages/AboutPage";
import ShopPage from "./pages/ShopPage";
import BlogPage from "./pages/BlogPage";
import ContactPage from "./pages/ContactPage";

import Navbar from "./components/Navbar";
import {
  BookingModal,
  VideoModal,
  BlogModal,
} from "./components/Modals";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.replace("#", ""));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname, hash]);

  return null;
}

function AppContent() {
  const [booking, setBooking] = useState({
    open: false,
    service: "",
  });

  const [videoOpen, setVideoOpen] = useState(false);
  const [activeBlog, setActiveBlog] = useState(null);

  const openBooking = (service = "1-Year Kundli Analysis") => {
    setBooking({ open: true, service });
  };

  const closeBooking = () => {
    setBooking({ open: false, service: "" });
  };

  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              onOpenBooking={openBooking}
              onOpenVideo={() => setVideoOpen(true)}
              onOpenBlog={setActiveBlog}
            />
          }
        />

        <Route
          path="/about-swathi/"
          element={
            <>
              <Navbar onOpenBooking={openBooking} />
              <AboutPage onOpenBooking={openBooking} />
            </>
          }
        />

        <Route
          path="/shop/"
          element={
            <>
              <Navbar onOpenBooking={openBooking} />
              <ShopPage onOpenBooking={openBooking} />
            </>
          }
        />

        <Route
          path="/blog/"
          element={
            <>
              <Navbar onOpenBooking={openBooking} />
              <BlogPage onOpenBooking={openBooking} />
            </>
          }
        />

        <Route
          path="/contact/"
          element={
            <>
              <Navbar onOpenBooking={openBooking} />
              <ContactPage onOpenBooking={openBooking} />
            </>
          }
        />

        <Route
          path="/:service/"
          element={
            <>
              <Navbar onOpenBooking={openBooking} />
              <ServicePages onBook={openBooking} />
            </>
          }
        />
      </Routes>

      <BookingModal
        open={booking.open}
        initialService={booking.service}
        onClose={closeBooking}
      />

      <VideoModal
        open={videoOpen}
        onClose={() => setVideoOpen(false)}
        onBook={openBooking}
      />

      <BlogModal
        post={activeBlog}
        onClose={() => setActiveBlog(null)}
        onBook={openBooking}
      />

      <PromoPopup onConsult={openBooking} />
    </>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </HelmetProvider>
  );
}
