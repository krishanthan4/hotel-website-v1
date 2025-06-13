'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../../components/Layout/Header';
import Footer from '../../components/Layout/Footer';
import RoomsSection from '../../components/Rooms/RoomsSection';
import BookingModal from '../../components/BookingModal';
import LoadingSpinner from '../../components/LoadingSpinner';

export default function Rooms() {
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-black text-white">
        {isLoading && <LoadingSpinner />}
        
        {/* Hero Section */}
        <section className="pt-20 pb-10 px-6">
          <div className="max-w-7xl mx-auto">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-white via-cyan-200 to-blue-400 bg-clip-text text-transparent">
                Luxury Accommodations
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Discover our collection of exquisite rooms, suites, and villas designed for the ultimate comfort and luxury experience
              </p>
            </motion.div>
          </div>
        </section>

        {/* Rooms Section */}
        <RoomsSection />

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-cyan-900/20 to-blue-900/20 backdrop-blur-sm">
          <div className="max-w-4xl mx-auto text-center px-6">
            <motion.h2 
              className="text-4xl font-bold mb-8"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              Need Help Choosing?
            </motion.h2>
            <motion.p 
              className="text-xl text-gray-300 mb-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Our concierge team is here to help you find the perfect accommodation for your stay
            </motion.p>
            <motion.button 
              onClick={() => setShowBookingModal(true)}
              className="px-12 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full text-xl font-semibold hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              Contact Concierge
            </motion.button>
          </div>
        </section>

        {/* Booking Modal */}
        <BookingModal 
          isOpen={showBookingModal}
          onClose={() => setShowBookingModal(false)}
          room={{ name: 'Selected Room', price: '$450', description: 'Luxury accommodation' }}
        />
      </div>
      <Footer />
    </>
  );
}
