"use client";
import Header from "../components/Layout/Header";
import HeroSection from "../components/Hero/HeroSection";
import FeaturesSection from "../components/Features/FeaturesSection";
import GallerySection from "../components/Gallery/GallerySection";
import TestimonialsSection from "../components/Testimonials/TestimonialsSection";
import Footer from "../components/Layout/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <GallerySection />
        <TestimonialsSection />
      </main>
      <Footer />
    </>
  );
}
