'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { XMarkIcon, ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import { StarIcon, CheckIcon } from '@heroicons/react/24/solid';

interface RoomDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  room?: any;
  onBook: () => void;
}

export default function RoomDetailsModal({ isOpen, onClose, room, onBook }: RoomDetailsModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!room) return null;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % room.gallery.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + room.gallery.length) % room.gallery.length);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-cyan-400/30"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-gray-700">
              <div>
                <h2 className="text-3xl font-bold text-white">{room.name}</h2>
                <div className="flex items-center space-x-2 mt-1">
                  <StarIcon className="h-5 w-5 text-yellow-400" />
                  <span className="text-white font-semibold">{room.rating}</span>
                  <span className="text-gray-400">• {room.category}</span>
                </div>
              </div>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-white p-2 rounded-full hover:bg-gray-700 transition-colors"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>

            {/* Image Gallery */}
            <div className="relative aspect-video">
              <img
                src={room.gallery[currentImageIndex]}
                alt={`${room.name} - Image ${currentImageIndex + 1}`}
                className="w-full h-full object-cover"
              />
              
              {/* Navigation Buttons */}
              {room.gallery.length > 1 && (
                <>
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-colors"
                  >
                    <ChevronLeftIcon className="h-6 w-6" />
                  </button>
                  
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-colors"
                  >
                    <ChevronRightIcon className="h-6 w-6" />
                  </button>
                </>
              )}

              {/* Image Indicators */}
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {room.gallery.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      index === currentImageIndex ? 'bg-white' : 'bg-white/50'
                    }`}
                  />
                ))}
              </div>

              {/* Price Overlay */}
              <div className="absolute top-4 right-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-4 py-2 rounded-full">
                <span className="text-2xl font-bold">{room.price}</span>
                <span className="text-sm">/night</span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Room Info */}
                <div>
                  <h3 className="text-xl font-semibold text-white mb-4">Room Details</h3>
                  <p className="text-gray-300 mb-6">{room.description}</p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <span className="text-gray-400 text-sm">Capacity</span>
                      <p className="text-white font-semibold">{room.capacity}</p>
                    </div>
                    <div>
                      <span className="text-gray-400 text-sm">Size</span>
                      <p className="text-white font-semibold">{room.size}</p>
                    </div>
                  </div>

                  <h4 className="text-lg font-semibold text-white mb-3">Features</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {room.detailedFeatures.map((feature, index) => {
                      const IconComponent = feature.icon;
                      return (
                        <div key={index} className="flex items-center text-gray-300">
                          <IconComponent size={16} className="text-cyan-400 mr-2" />
                          <span className="text-sm">{feature.name}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Amenities */}
                <div>
                  <h3 className="text-xl font-semibold text-white mb-4">Amenities</h3>
                  <div className="space-y-2">
                    {room.amenities.map((amenity, index) => (
                      <div key={index} className="flex items-center text-gray-300">
                        <CheckIcon className="h-4 w-4 text-green-400 mr-3" />
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-8 flex space-x-4">
                <motion.button
                  onClick={onBook}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-4 rounded-lg font-semibold text-lg"
                >
                  Book This Room
                </motion.button>
                <motion.button
                  onClick={onClose}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-8 border border-gray-600 text-gray-300 hover:text-white hover:border-gray-500 py-4 rounded-lg font-semibold transition-colors"
                >
                  Close
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
