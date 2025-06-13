'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { XMarkIcon, ClockIcon, UserGroupIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline';

interface AmenityDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  amenity?: any;
}

export default function AmenityDetailsModal({ isOpen, onClose, amenity }: AmenityDetailsModalProps) {
  if (!amenity) return null;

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
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="relative h-64 bg-gradient-to-br from-blue-400 to-teal-500 overflow-hidden">
              <div className="absolute inset-0 bg-black/20"></div>
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-white hover:bg-white/20 rounded-full p-2 z-10"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
              <div className="absolute bottom-4 left-4">
                <div className="bg-white/20 backdrop-blur-sm rounded-full p-3 mb-3">
                  <amenity.icon className="h-8 w-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-white">{amenity.title}</h2>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <p className="text-gray-600 mb-6 text-lg">{amenity.description}</p>
              
              {/* Features */}
              <h3 className="text-xl font-semibold text-gray-800 mb-4">What's Included</h3>
              <div className="grid grid-cols-2 gap-3 mb-6">
                {amenity.features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <span className="text-gray-600">{feature}</span>
                  </div>
                ))}
              </div>

              {/* Additional Info */}
              <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-gray-50 rounded-lg">
                <div className="text-center">
                  <ClockIcon className="h-6 w-6 text-blue-500 mx-auto mb-2" />
                  <span className="text-sm text-gray-600">Open Daily</span>
                  <p className="font-semibold">6AM - 10PM</p>
                </div>
                <div className="text-center">
                  <UserGroupIcon className="h-6 w-6 text-blue-500 mx-auto mb-2" />
                  <span className="text-sm text-gray-600">Capacity</span>
                  <p className="font-semibold">50+ Guests</p>
                </div>
                <div className="text-center">
                  <CurrencyDollarIcon className="h-6 w-6 text-blue-500 mx-auto mb-2" />
                  <span className="text-sm text-gray-600">Pricing</span>
                  <p className="font-semibold">Included</p>
                </div>
              </div>

              {/* Action Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors duration-200"
                onClick={onClose}
              >
                Close Details
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
