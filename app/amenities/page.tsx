'use client';
import { motion } from 'framer-motion';
import { useState } from 'react';

export default function AmenitiesPage() {
  const [activeTab, setActiveTab] = useState('wellness');

  const amenityCategories = {
    wellness: {
      title: 'Wellness & Spa',
      amenities: [
        { name: 'Ocean Spa', description: 'World-class spa treatments with ocean views', icon: '🧘‍♀️' },
        { name: 'Fitness Center', description: '24/7 state-of-the-art fitness facility', icon: '💪' },
        { name: 'Yoga Pavilion', description: 'Beachside yoga and meditation sessions', icon: '🕉️' },
        { name: 'Sauna & Steam', description: 'Relaxation and rejuvenation facilities', icon: '♨️' }
      ]
    },
    dining: {
      title: 'Dining & Bars',
      amenities: [
        { name: 'Azure Restaurant', description: 'Fine dining with ocean panorama', icon: '🍽️' },
        { name: 'Sunset Lounge', description: 'Cocktails and live music at sunset', icon: '🍹' },
        { name: 'Beach Grill', description: 'Casual beachside dining experience', icon: '🔥' },
        { name: 'Room Service', description: '24/7 gourmet room service', icon: '🛎️' }
      ]
    },
    recreation: {
      title: 'Recreation',
      amenities: [
        { name: 'Infinity Pool', description: 'Stunning infinity pool overlooking the ocean', icon: '🏊‍♂️' },
        { name: 'Water Sports', description: 'Kayaking, snorkeling, and diving', icon: '🏄‍♂️' },
        { name: 'Tennis Court', description: 'Professional tennis court with coaching', icon: '🎾' },
        { name: 'Private Beach', description: 'Exclusive pristine beach access', icon: '🏖️' }
      ]
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-black text-white">
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center">
        <motion.div 
          className="text-center z-10"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Premium Amenities
          </h1>
          <p className="text-xl text-gray-300">
            Everything you need for the perfect stay
          </p>
        </motion.div>
      </section>

      {/* Amenities Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          {/* Tab Navigation */}
          <motion.div 
            className="flex justify-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex bg-gray-800/50 rounded-full p-2 backdrop-blur-sm border border-white/10">
              {Object.keys(amenityCategories).map((category) => (
                <motion.button
                  key={category}
                  onClick={() => setActiveTab(category)}
                  className={`px-6 py-3 rounded-full transition-all duration-300 ${
                    activeTab === category
                      ? 'bg-cyan-500 text-white'
                      : 'text-gray-300 hover:text-white'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {amenityCategories[category].title}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Amenities Grid */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-4xl font-bold text-center mb-12 text-cyan-400">
              {amenityCategories[activeTab].title}
            </h2>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {amenityCategories[activeTab].amenities.map((amenity, index) => (
                <motion.div
                  key={amenity.name}
                  initial={{ opacity: 0, y: 50, rotateY: -30 }}
                  animate={{ opacity: 1, y: 0, rotateY: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="group p-6 bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl backdrop-blur-sm border border-white/10 hover:border-cyan-400/50 transition-all duration-500"
                  whileHover={{ y: -10, scale: 1.05, rotateY: 5 }}
                >
                  <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {amenity.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-cyan-400 transition-colors">
                    {amenity.name}
                  </h3>
                  <p className="text-gray-400 group-hover:text-gray-300 transition-colors">
                    {amenity.description}
                  </p>
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-blue-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
