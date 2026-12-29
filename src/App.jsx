import { useState } from "react";
import Navbar from "./components/Navbar";
import RotatoryShowcase from "./components/RotatoryShowcase";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ProductsSection from "./components/ProductsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import Lightbox from "./components/Lightbox";

export default function App() {
  const [lightboxItem, setLightboxItem] = useState(null);

  const handleOpenLightbox = (src, alt, caption) => {
    setLightboxItem({ src, alt, caption });
  };

  return (
    <>
      <div className="bg-canvas" aria-hidden="true">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="orb orb-4" />
        <div className="thread-grid-overlay" />
      </div>

      <Navbar />

      <main>
        <RotatoryShowcase onOpenLightbox={handleOpenLightbox} />
        <HeroSection />
        <AboutSection />
        <ProductsSection onOpenLightbox={handleOpenLightbox} />
        <ContactSection />
      </main>

      <Footer />

      <Lightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </>
  );
}
