'use client';
import { motion } from 'framer-motion';
import { useState } from 'react';
import Navigation from '../../components/Navigation';
import AmenitiesSection from '../../components/Amenities/AmenitiesSection';
import ActivitiesSection from '../../components/Activities/ActivitiesSection';
import DiningSection from '../../components/Dining/DiningSection';

export default function AmenitiesPage() {
  const [activeTab, setActiveTab] = useState('amenities');

  const tabs = [
    { id: 'amenities', label: 'Amenities', component: AmenitiesSection },
    { id: 'activities', label: 'Activities', component: ActivitiesSection },
    { id: 'dining', label: 'Dining', component: DiningSection }
  ];

  const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component || AmenitiesSection;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-black text-white">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative pt-20 pb-10 flex items-center justify-center">
        <motion.div 
          className="text-center z-10"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-6xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Premium Experiences
          </h1>
          <p className="text-xl text-gray-300">
            Everything you need for the perfect luxury getaway
          </p>
        </motion.div>
      </section>

      {/* Tab Navigation */}
      <section className="pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            className="flex justify-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex bg-gray-800/50 rounded-full p-2 backdrop-blur-sm border border-white/10">
              {tabs.map((tab) => (
                <motion.button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-3 rounded-full transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-cyan-500 text-white'
                      : 'text-gray-300 hover:text-white'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {tab.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Dynamic Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <ActiveComponent />
      </motion.div>
    </div>
  );
}
