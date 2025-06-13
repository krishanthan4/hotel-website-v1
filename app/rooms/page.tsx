'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import Navigation from '../../components/Navigation';
import RoomsSection from '../../components/Rooms/RoomsSection';
import BookingModal from '../../components/BookingModal';
import LoadingSpinner from '../../components/LoadingSpinner';
import { Bed, Eye, Home, Users, Bath, Wifi, Car, Coffee, Waves, ChefHat } from 'lucide-react';

export default function Rooms() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedRoom, setSelectedRoom] = useState<number | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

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
    setShowBookingModal(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-black text-white">
      <Navigation />
      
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

      {/* Use the comprehensive RoomsSection component */}
      <RoomsSection />

      {/* Booking Modal */}
      <BookingModal 
        isOpen={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        room={selectedRoom ? { name: 'Selected Room', price: '$450', description: 'Luxury accommodation' } : undefined}
      />
    </div>
  );
}
