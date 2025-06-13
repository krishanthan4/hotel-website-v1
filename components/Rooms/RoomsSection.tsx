'use client';

import { motion } from 'framer-motion';
import { StarIcon, UserGroupIcon, WifiIcon } from '@heroicons/react/24/solid';

const rooms = [
  {
    id: 1,
    name: 'Ocean Vista Suite',
    price: '$450',
    image: '/api/placeholder/600/400',
    capacity: '2 Guests',
    size: '65 m²',
    features: ['Ocean View', 'King Bed', 'Private Balcony', 'Mini Bar'],
    rating: 4.9,
    description: 'Luxurious suite with panoramic ocean views and private balcony.'
  },
  {
    id: 2,
    name: 'Beachfront Villa',
    price: '$750',
    image: '/api/placeholder/600/400',
    capacity: '4 Guests',
    size: '120 m²',
    features: ['Direct Beach Access', 'Private Pool', '2 Bedrooms', 'Kitchen'],
    rating: 5.0,
    description: 'Exclusive villa with direct beach access and private pool.'
  },
  {
    id: 3,
    name: 'Sunset Pavilion',
    price: '$320',
    image: '/api/placeholder/600/400',
    capacity: '2 Guests',
    size: '45 m²',
    features: ['Sunset View', 'Queen Bed', 'Garden Access', 'Spa Bath'],
    rating: 4.8,
    description: 'Romantic pavilion perfect for watching spectacular sunsets.'
  },
  {
    id: 4,
    name: 'Family Retreat',
    price: '$580',
    image: '/api/placeholder/600/400',
    capacity: '6 Guests',
    size: '90 m²',
    features: ['Family Suite', '3 Beds', 'Living Area', 'Kids Zone'],
    rating: 4.7,
    description: 'Spacious family suite with dedicated kids area and entertainment.'
  }
];

export default function RoomsSection() {
  return (
    <section id="rooms" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Luxury <span className="text-blue-600">Accommodations</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Choose from our collection of elegantly designed rooms and suites,
            each offering unique views and premium amenities.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {rooms.map((room, index) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative h-64 bg-gray-200">
                <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    Featured
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="flex items-center space-x-1 mb-2">
                    <StarIcon className="h-4 w-4 text-yellow-400" />
                    <span className="font-semibold">{room.rating}</span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">
                      {room.name}
                    </h3>
                    <p className="text-gray-600 mb-3">{room.description}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold text-blue-600">{room.price}</div>
                    <div className="text-sm text-gray-500">per night</div>
                  </div>
                </div>

                <div className="flex items-center space-x-4 mb-4 text-sm text-gray-600">
                  <div className="flex items-center space-x-1">
                    <UserGroupIcon className="h-4 w-4" />
                    <span>{room.capacity}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <WifiIcon className="h-4 w-4" />
                    <span>{room.size}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-6">
                  {room.features.map((feature, featureIndex) => (
                    <span
                      key={featureIndex}
                      className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                <div className="flex space-x-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors duration-200"
                  >
                    Book Now
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-6 border border-blue-600 text-blue-600 hover:bg-blue-50 py-3 rounded-lg font-semibold transition-colors duration-200"
                  >
                    View Details
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
