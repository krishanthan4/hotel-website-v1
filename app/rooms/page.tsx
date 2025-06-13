'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Bed, Eye, Home, Users, Bath, Wifi, Car, Coffee, Waves, ChefHat } from 'lucide-react';

export default function Rooms() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedRoom, setSelectedRoom] = useState<number | null>(null);

  const rooms = [
    {
      id: 1,
      name: 'Ocean View Suite',
      category: 'suite',
      price: '$899/night',
      image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=600&h=400&fit=crop&crop=center',
      features: [
        { name: 'King Bed', icon: Bed },
        { name: 'Ocean View', icon: Eye },
        { name: 'Private Balcony', icon: Home },
        { name: 'Spa Bath', icon: Bath }
      ],
      description: 'Luxurious suite with panoramic ocean views and premium amenities.'
    },
    {
      id: 2,
      name: 'Presidential Villa',
      category: 'villa',
      price: '$2,499/night',
      image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&h=400&fit=crop&crop=center',
      features: [
        { name: 'Private Pool', icon: Waves },
        { name: '3 Bedrooms', icon: Users },
        { name: 'Butler Service', icon: Coffee },
        { name: 'Chef Kitchen', icon: ChefHat }
      ],
      description: 'Ultimate luxury villa with private beach access and personalized service.'
    },
    {
      id: 3,
      name: 'Deluxe Room',
      category: 'room',
      price: '$449/night',
      image: 'https://images.unsplash.com/photo-1561501900-3701fa6a0864?w=600&h=400&fit=crop&crop=center',
      features: [
        { name: 'Queen Bed', icon: Bed },
        { name: 'Garden View', icon: Eye },
        { name: 'Mini Bar', icon: Coffee },
        { name: 'Free WiFi', icon: Wifi }
      ],
      description: 'Elegant room with modern amenities and serene garden views.'
    },
    {
      id: 4,
      name: 'Penthouse Suite',
      category: 'suite',
      price: '$1,899/night',
      image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&h=400&fit=crop&crop=center',
      features: [
        { name: '2 Bedrooms', icon: Users },
        { name: 'Rooftop Terrace', icon: Home },
        { name: 'Hot Tub', icon: Bath },
        { name: 'City View', icon: Eye }
      ],
      description: 'Stunning penthouse with private terrace and city skyline views.'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Rooms' },
    { id: 'room', name: 'Deluxe Rooms' },
    { id: 'suite', name: 'Suites' },
    { id: 'villa', name: 'Villas' }
  ];

  const filteredRooms = selectedCategory === 'all' 
    ? rooms 
    : rooms.filter(room => room.category === selectedCategory);

  const handleBookRoom = (roomId: number, roomName: string) => {
    setSelectedRoom(roomId);
    // You can add booking logic here or navigate to a booking form
    alert(`Booking ${roomName}... This would redirect to booking form.`);
  };

  const handleContactConcierge = () => {
    // Navigate to contact page or open contact modal
    window.location.href = '/contact';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-black text-white pt-20">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/20 backdrop-blur-lg border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <Link href="/">
              <motion.h1 
                className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent cursor-pointer"
                whileHover={{ scale: 1.05 }}
              >
                Azure Shores
              </motion.h1>
            </Link>
            <div className="hidden md:flex space-x-8">
              {['Home', 'Rooms', 'Packages', 'Amenities', 'Contact'].map((item) => (
                <Link key={item} href={item === 'Home' ? '/' : `/${item.toLowerCase()}`}>
                  <motion.span 
                    className={`hover:text-cyan-400 transition-colors cursor-pointer ${
                      item === 'Rooms' ? 'text-cyan-400' : 'text-white'
                    }`}
                    whileHover={{ scale: 1.1 }}
                  >
                    {item}
                  </motion.span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20 px-6">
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

          {/* Category Filter */}
          <motion.div
            className="flex justify-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex space-x-4 bg-black/30 backdrop-blur-sm rounded-full p-2">
              {categories.map((category) => (
                <motion.button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-6 py-3 rounded-full transition-all duration-300 ${
                    selectedCategory === category.id
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white'
                      : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {category.name}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Rooms Grid */}
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-2 gap-8"
            layout
          >
            {filteredRooms.map((room, index) => (
              <motion.div
                key={room.id}
                className="group relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl overflow-hidden backdrop-blur-sm border border-white/10 hover:border-cyan-400/50 transition-all duration-500"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02, rotateY: 2 }}
                layout
              >
                <div className="aspect-video relative overflow-hidden">
                  <img 
                    src={room.image} 
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent z-10" />
                  <div className="absolute top-4 right-4 z-20">
                    <span className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                      {room.price}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-cyan-400 transition-colors">
                    {room.name}
                  </h3>
                  <p className="text-gray-300 mb-4">
                    {room.description}
                  </p>

                  <div className="grid grid-cols-2 gap-2 mb-6">
                    {room.features.map((feature, idx) => {
                      const IconComponent = feature.icon;
                      return (
                        <motion.div
                          key={idx}
                          className="flex items-center text-sm text-gray-300"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5 + idx * 0.1 }}
                        >
                          <IconComponent size={16} className="text-cyan-400 mr-2" />
                          {feature.name}
                        </motion.div>
                      );
                    })}
                  </div>

                  <motion.button
                    onClick={() => handleBookRoom(room.id, room.name)}
                    className="w-full py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 cursor-pointer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {selectedRoom === room.id ? 'Processing...' : 'Book Now'}
                  </motion.button>
                </div>

                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </motion.div>
            ))}
          </motion.div>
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
            onClick={handleContactConcierge}
            className="px-12 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full text-xl font-semibold hover:shadow-2xl hover:shadow-cyan-500/50 transition-all duration-300 cursor-pointer"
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
    </div>
  );
}
