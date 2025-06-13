'use client';

import { motion } from 'framer-motion';
import { StarIcon, ClockIcon, MapPinIcon } from '@heroicons/react/24/solid';

const restaurants = [
  {
    name: 'Ocean Breeze',
    cuisine: 'Mediterranean',
    description: 'Fine dining with panoramic ocean views and fresh seafood specialties',
    image: '/api/placeholder/500/300',
    rating: 4.9,
    priceRange: '$$$',
    hours: '6:00 PM - 11:00 PM',
    location: 'Beachfront Terrace',
    specialties: ['Fresh Lobster', 'Grilled Fish', 'Pasta', 'Wine Selection']
  },
  {
    name: 'Sunset Grill',
    cuisine: 'International',
    description: 'Casual beachside dining with grilled specialties and tropical cocktails',
    image: '/api/placeholder/500/300',
    rating: 4.7,
    priceRange: '$$',
    hours: '12:00 PM - 10:00 PM',
    location: 'Beach Bar',
    specialties: ['BBQ Ribs', 'Burgers', 'Cocktails', 'Live Music']
  },
  {
    name: 'Spice Garden',
    cuisine: 'Asian Fusion',
    description: 'Authentic Asian flavors with modern presentation in a tropical setting',
    image: '/api/placeholder/500/300',
    rating: 4.8,
    priceRange: '$$',
    hours: '6:00 PM - 10:30 PM',
    location: 'Garden Pavilion',
    specialties: ['Sushi', 'Thai Curry', 'Dim Sum', 'Sake Bar']
  }
];

export default function DiningSection() {
  return (
    <section id="dining" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Culinary <span className="text-blue-600">Excellence</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Embark on a gastronomic journey with our diverse dining options,
            from fine dining to casual beachside meals.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {restaurants.map((restaurant, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative h-64 bg-gradient-to-br from-orange-400 to-red-500">
                <div className="absolute inset-0 bg-black/30"></div>
                <div className="absolute top-4 left-4 flex space-x-2">
                  <span className="bg-white/90 text-gray-800 px-3 py-1 rounded-full text-sm font-semibold">
                    {restaurant.cuisine}
                  </span>
                  <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {restaurant.priceRange}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl font-bold text-white mb-2">{restaurant.name}</h3>
                  <div className="flex items-center space-x-1">
                    <StarIcon className="h-5 w-5 text-yellow-400" />
                    <span className="text-white font-semibold">{restaurant.rating}</span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <p className="text-gray-600 mb-4">{restaurant.description}</p>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <ClockIcon className="h-4 w-4" />
                    <span>{restaurant.hours}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <MapPinIcon className="h-4 w-4" />
                    <span>{restaurant.location}</span>
                  </div>
                </div>

                <div className="mb-6">
                  <h4 className="font-semibold text-gray-800 mb-2">Specialties</h4>
                  <div className="flex flex-wrap gap-2">
                    {restaurant.specialties.map((specialty, specialtyIndex) => (
                      <span
                        key={specialtyIndex}
                        className="bg-orange-50 text-orange-700 px-3 py-1 rounded-full text-xs"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-semibold transition-colors duration-200"
                >
                  Make Reservation
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
