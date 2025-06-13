'use client';
import Header from '../components/Layout/Header';
import HeroSection from '../components/Hero/HeroSection';
import FeaturesSection from '../components/Features/FeaturesSection';
import RoomsSection from '../components/Rooms/RoomsSection';
import AmenitiesSection from '../components/Amenities/AmenitiesSection';
import DiningSection from '../components/Dining/DiningSection';
import ActivitiesSection from '../components/Activities/ActivitiesSection';
import GallerySection from '../components/Gallery/GallerySection';
import TestimonialsSection from '../components/Testimonials/TestimonialsSection';
import Footer from '../components/Layout/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <FeaturesSection />
        <RoomsSection />
        <AmenitiesSection />
        <DiningSection />
        <ActivitiesSection />
        <GallerySection />
        <TestimonialsSection />
      </main>
      <Footer />
    </>
  );
}
