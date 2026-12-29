import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import MenuSection from "./components/MenuSection";
import DietarySection from "./components/DietarySection";
import CateringSection from "./components/CateringSection";
import GallerySection from "./components/GallerySection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-cream text-cocoa">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <MenuSection />
        <DietarySection />
        <CateringSection />
        <GallerySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}