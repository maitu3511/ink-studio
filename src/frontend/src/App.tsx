import { useCallback, useState } from "react";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import AboutSection from "./pages/AboutSection";
import ArtistsSection from "./pages/ArtistsSection";
import BookingSection from "./pages/BookingSection";
import ContactSection from "./pages/ContactSection";
import FooterSection from "./pages/FooterSection";
import GallerySection from "./pages/GallerySection";
import HeroSection from "./pages/HeroSection";
import InstagramReelSection from "./pages/InstagramReelSection";
import ServicesSection from "./pages/ServicesSection";
import TestimonialsSection from "./pages/TestimonialsSection";

export default function App() {
  const [loading, setLoading] = useState(true);

  const handleLoadComplete = useCallback(() => {
    setLoading(false);
  }, []);

  return (
    <>
      {loading && <LoadingScreen onComplete={handleLoadComplete} />}
      <div
        className={`transition-opacity duration-700 ${
          loading ? "opacity-0" : "opacity-100"
        }`}
      >
        <Navbar />
        <FloatingWhatsApp />
        <main>
          <HeroSection />
          <GallerySection />
          <ArtistsSection />
          <AboutSection />
          <ServicesSection />
          <TestimonialsSection />
          <InstagramReelSection />
          <BookingSection />
          <ContactSection />
        </main>
        <FooterSection />
      </div>
    </>
  );
}
