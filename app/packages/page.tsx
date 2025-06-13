'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useState } from 'react';
import { Heart, Users, Sparkles, Star, Check } from 'lucide-react';
import Header from '../../components/Layout/Header';
import Footer from '../../components/Layout/Footer';
import BookingModal from '../../components/BookingModal';

export default function Packages() {
  const [selectedPackage, setSelectedPackage] = useState(1);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 300], [0, 100]);

  const packages = [
    {
      id: 1,
      name: 'Romantic Getaway',
      duration: '3 Days / 2 Nights',
      price: '$1,299',
      originalPrice: '$1,599',
      image: 'https://images.unsplash.com/photo-1569949381669-ecf31ae8e613?w=500&h=300&fit=crop&crop=center',
      icon: Heart,
      features: [
        'Ocean View Suite',
        'Couples Spa Treatment',
        'Private Beach Dinner',
        'Champagne Welcome',
        'Late Checkout'
      ],
      popular: true
    },
    {
      id: 2,
      name: 'Family Adventure',
      duration: '5 Days / 4 Nights',
      price: '$2,199',
      originalPrice: '$2,699',
      image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=500&h=300&fit=crop&crop=center',
      icon: Users,
      features: [
        'Family Villa',
        'Kids Club Access',
        'Adventure Activities',
        'Family Pool Time',
        'All Meals Included'
      ],
      popular: false
    },
    {
      id: 3,
      name: 'Wellness Retreat',
      duration: '7 Days / 6 Nights',
      price: '$3,499',
      originalPrice: '$4,199',
      image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=300&fit=crop&crop=center',
      icon: Sparkles,
      features: [
        'Spa Suite',
        'Daily Yoga Classes',
        'Wellness Treatments',
        'Healthy Cuisine',
        'Meditation Sessions'
      ],
      popular: false
    }
  ];

  const handleBookPackage = (pkg: any) => {
    setSelectedPackage(pkg.id);
    setShowBookingModal(true);
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-black text-white">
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
                Exclusive Packages
              </h1>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Carefully curated experiences designed to create unforgettable memories during your stay at Azure Bay Resort
              </p>
            </motion.div>

            {/* Packages Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
              {packages.map((pkg, index) => {
                const IconComponent = pkg.icon;
                return (
                  <motion.div
                    key={pkg.id}
                    className="relative group bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl overflow-hidden backdrop-blur-sm border border-white/10 hover:border-cyan-400/50 transition-all duration-500"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.2 }}
                    whileHover={{ scale: 1.05, rotateY: 5 }}
                  >
                    {pkg.popular && (
                      <div className="absolute top-4 left-4 z-20">
                        <div className="flex items-center bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-3 py-1 rounded-full text-sm font-bold">
                          <Star size={14} className="mr-1" />
                          Most Popular
                        </div>
                      </div>
                    )}

                    <div className="aspect-video relative overflow-hidden">
                      <img 
                        src={pkg.image} 
                        alt={pkg.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                      <div className="absolute bottom-4 left-4 z-10">
                        <IconComponent size={32} className="text-cyan-400" />
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-2xl font-bold mb-1 group-hover:text-cyan-400 transition-colors">
                            {pkg.name}
                          </h3>
                          <p className="text-gray-400">{pkg.duration}</p>
                        </div>
                        <div className="text-right">
                          <span className="text-2xl font-bold text-cyan-400">{pkg.price}</span>
                          <p className="text-sm text-gray-400 line-through">{pkg.originalPrice}</p>
                        </div>
                      </div>

                      <div className="space-y-2 mb-6">
                        {pkg.features.map((feature, idx) => (
                          <motion.div
                            key={idx}
                            className="flex items-center text-sm text-gray-300"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.5 + idx * 0.1 }}
                          >
                            <Check size={16} className="text-cyan-400 mr-3" />
                            {feature}
                          </motion.div>
                        ))}
                      </div>

                      <motion.button
                        onClick={() => handleBookPackage(pkg)}
                        className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        Book Package
                      </motion.button>
                    </div>

                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-cyan-900/20 to-blue-900/20 backdrop-blur-sm">
          <div className="max-w-4xl mx-auto text-center px-6">
            <motion.h2 
              className="text-4xl font-bold mb-8"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              Ready to Book Your Package?
            </motion.h2>
            <motion.p 
              className="text-xl text-gray-300 mb-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Contact our specialists to customize your perfect getaway experience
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
              Get Custom Quote
            </motion.button>
          </div>
        </section>

        {/* Booking Modal */}
        <BookingModal 
          isOpen={showBookingModal}
          onClose={() => setShowBookingModal(false)}
          room={selectedPackage ? packages.find(p => p.id === selectedPackage) : undefined}
        />
      </div>
      <Footer />
    </>
  );
}
