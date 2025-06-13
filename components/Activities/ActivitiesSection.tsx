'use client';

import { motion } from 'framer-motion';
import { 
  BeakerIcon,
  CameraIcon,
  GlobeAltIcon,
  HeartIcon,
  MusicalNoteIcon,
  SunIcon
} from '@heroicons/react/24/outline';

const activities = [
  {
    icon: GlobeAltIcon,
    title: 'Snorkeling Adventure',
    description: 'Explore vibrant coral reefs and marine life',
    duration: '3 hours',
    difficulty: 'Beginner',
    price: '$85',
    image: '/api/placeholder/400/250'
  },
  {
    icon: SunIcon,
    title: 'Sunset Cruise',
    description: 'Romantic cruise with dinner and live music',
    duration: '4 hours',
    difficulty: 'All levels',
    price: '$150',
    image: '/api/placeholder/400/250'
  },
  {
    icon: BeakerIcon,
    title: 'Cooking Classes',
    description: 'Learn local cuisine from expert chefs',
    duration: '2 hours',
    difficulty: 'All levels',
    price: '$95',
    image: '/api/placeholder/400/250'
  },
  {
    icon: HeartIcon,
    title: 'Spa Wellness',
    description: 'Rejuvenating treatments and meditation',
    duration: '90 minutes',
    difficulty: 'Relaxing',
    price: '$120',
    image: '/api/placeholder/400/250'
  },
  {
    icon: CameraIcon,
    title: 'Photography Tour',
    description: 'Capture stunning landscapes with a pro',
    duration: '3 hours',
    difficulty: 'All levels',
    price: '$110',
    image: '/api/placeholder/400/250'
  },
  {
    icon: MusicalNoteIcon,
    title: 'Beach Party',
    description: 'Live DJ, dancing, and tropical cocktails',
    duration: '4 hours',
    difficulty: 'Fun',
    price: '$65',
    image: '/api/placeholder/400/250'
  }
];

export default function ActivitiesSection() {
  return (
    <section id="activities" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Exciting <span className="text-blue-600">Activities</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Create unforgettable memories with our curated selection of activities
            designed for adventure, relaxation, and cultural immersion.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {activities.map((activity, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="relative h-48 bg-gradient-to-br from-teal-400 to-blue-500 overflow-hidden">
                  <div className="absolute inset-0 bg-black/20"></div>
                  <div className="absolute top-4 right-4">
                    <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                      {activity.price}
                    </span>
                  </div>
                  <div className="absolute bottom-4 left-4">
                    <div className="bg-white/20 backdrop-blur-sm rounded-full p-3 mb-3">
                      <activity.icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white">{activity.title}</h3>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-gray-600 mb-4">{activity.description}</p>
                  
                  <div className="flex justify-between items-center mb-4">
                    <div className="text-sm text-gray-600">
                      <span className="font-semibold">Duration:</span> {activity.duration}
                    </div>
                    <div className="text-sm text-gray-600">
                      <span className="font-semibold">Level:</span> {activity.difficulty}
                    </div>
                  </div>

                  <div className="flex space-x-3">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex-1 bg-teal-600 hover:bg-teal-700 text-white py-3 rounded-lg font-semibold transition-colors duration-200"
                    >
                      Book Now
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="px-4 border border-teal-600 text-teal-600 hover:bg-teal-50 py-3 rounded-lg font-semibold transition-colors duration-200"
                    >
                      Details
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
