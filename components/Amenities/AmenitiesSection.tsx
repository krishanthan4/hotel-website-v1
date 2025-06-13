'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { toast } from 'sonner';
import { 
  SwatchIcon, 
  GlobeAltIcon, 
  HeartIcon,
  AcademicCapIcon,
  MusicalNoteIcon,
  SunIcon
} from '@heroicons/react/24/outline';
import AmenityDetailsModal from '../AmenityDetailsModal';

const amenities = [
  {
    icon: SwatchIcon,
    title: 'Infinity Pool',
    description: 'Three-tier infinity pool overlooking the ocean',
    image: '/api/placeholder/400/300',
    features: ['Ocean View', 'Pool Bar', 'Heated Water', 'Night Lighting']
  },
  {
    icon: HeartIcon,
    title: 'Luxury Spa',
    description: 'Award-winning spa with traditional and modern treatments',
    image: '/api/placeholder/400/300',
    features: ['Massage Therapy', 'Facial Treatments', 'Sauna & Steam', 'Yoga Studio']
  },
  {
    icon: AcademicCapIcon,
    title: 'Fitness Center',
    description: 'State-of-the-art equipment with personal trainers',
    image: '/api/placeholder/400/300',
    features: ['Modern Equipment', 'Personal Training', 'Group Classes', '24/7 Access']
  },
  {
    icon: GlobeAltIcon,
    title: 'Water Sports',
    description: 'Complete water sports center with equipment rental',
    image: '/api/placeholder/400/300',
    features: ['Snorkeling', 'Kayaking', 'Jet Skiing', 'Diving Lessons']
  },
  {
    icon: MusicalNoteIcon,
    title: 'Entertainment',
    description: 'Live music, shows, and cultural performances',
    image: '/api/placeholder/400/300',
    features: ['Live Music', 'Dance Shows', 'Cultural Events', 'Beach Parties']
  },
  {
    icon: SunIcon,
    title: 'Beach Club',
    description: 'Private beach with premium loungers and service',
    image: '/api/placeholder/400/300',
    features: ['Private Beach', 'Cabanas', 'Beach Service', 'Sunset Views']
  }
];

export default function AmenitiesSection() {
  const [selectedAmenity, setSelectedAmenity] = useState<any>(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  const handleLearnMore = (amenity: any) => {
    setSelectedAmenity(amenity);
    setShowDetailsModal(true);
    toast.info(`Learning more about ${amenity.title}`);
  };

  return (
    <section id="amenities" className="py-20 bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            World-Class <span className="text-blue-600">Amenities</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Indulge in our comprehensive collection of luxury amenities designed to provide
            you with the ultimate relaxation and entertainment experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {amenities.map((amenity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="relative h-48 bg-gradient-to-br from-blue-400 to-teal-500 overflow-hidden">
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="absolute top-4 left-4">
                    <div className="bg-white/20 backdrop-blur-sm rounded-full p-3">
                      <amenity.icon className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-bold text-white mb-2">{amenity.title}</h3>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-gray-600 mb-4">{amenity.description}</p>
                  
                  <div className="space-y-2">
                    {amenity.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <span className="text-sm text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <motion.button
                    onClick={() => handleLearnMore(amenity)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors duration-200"
                  >
                    Learn More
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Amenity Details Modal */}
      <AmenityDetailsModal 
        isOpen={showDetailsModal}
        onClose={() => setShowDetailsModal(false)}
        amenity={selectedAmenity}
      />
    </section>
  );
}
