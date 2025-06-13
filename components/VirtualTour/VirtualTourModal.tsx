'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef } from 'react';
import { XMarkIcon, ChevronLeftIcon, ChevronRightIcon, PlayIcon, PauseIcon } from '@heroicons/react/24/outline';
import { toast } from 'sonner';

interface VirtualTourModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const tourSpots = [
  {
    id: 1,
    name: 'Grand Lobby',
    type: 'video',
    media: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
    description: 'Welcome to our elegant reception area with stunning ocean views'
  },
  {
    id: 2,
    name: 'Ocean View Suite',
    type: 'image',
    media: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&h=600&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&h=600&fit=crop',
    description: 'Luxurious suite with panoramic ocean views and private balcony'
  },
  {
    id: 3,
    name: 'Infinity Pool',
    type: 'video',
    media: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=600&fit=crop',
    description: 'Stunning infinity pool overlooking the crystal blue ocean'
  },
  {
    id: 4,
    name: 'Fine Dining Restaurant',
    type: 'image',
    media: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop',
    thumbnail: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop',
    description: 'Exquisite dining experience with world-class cuisine'
  },
  {
    id: 5,
    name: 'Spa & Wellness',
    type: 'video',
    media: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    thumbnail: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&h=600&fit=crop',
    description: 'Rejuvenating treatments in our award-winning spa'
  }
];

export default function VirtualTourModal({ isOpen, onClose }: VirtualTourModalProps) {
  const [currentSpot, setCurrentSpot] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const nextSpot = () => {
    setCurrentSpot((prev) => (prev + 1) % tourSpots.length);
    setIsPlaying(false);
    toast.info(`Viewing: ${tourSpots[(currentSpot + 1) % tourSpots.length].name}`);
  };

  const prevSpot = () => {
    setCurrentSpot((prev) => (prev - 1 + tourSpots.length) % tourSpots.length);
    setIsPlaying(false);
    toast.info(`Viewing: ${tourSpots[(currentSpot - 1 + tourSpots.length) % tourSpots.length].name}`);
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        toast.info('Video paused');
      } else {
        videoRef.current.play();
        toast.success('Playing virtual tour video');
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleVideoEnded = () => {
    setIsPlaying(false);
    toast.info('Video completed');
  };

  const handleSpotClick = (index: number) => {
    setCurrentSpot(index);
    setIsPlaying(false);
    toast.info(`Viewing: ${tourSpots[index].name}`);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="relative w-full max-w-4xl bg-gray-900 rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-gray-700">
              <div>
                <h2 className="text-2xl font-bold text-white">Virtual Tour</h2>
                <p className="text-gray-400">Explore Azure Bay Resort</p>
              </div>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-white p-2 rounded-full hover:bg-gray-700 transition-colors"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>

            {/* Main Media */}
            <div className="relative aspect-video">
              {tourSpots[currentSpot].type === 'video' ? (
                <video
                  ref={videoRef}
                  src={tourSpots[currentSpot].media}
                  poster={tourSpots[currentSpot].thumbnail}
                  className="w-full h-full object-cover"
                  onEnded={handleVideoEnded}
                  onClick={togglePlay}
                />
              ) : (
                <img
                  src={tourSpots[currentSpot].media}
                  alt={tourSpots[currentSpot].name}
                  className="w-full h-full object-cover"
                />
              )}
              
              {/* Navigation Buttons */}
              <button
                onClick={prevSpot}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-colors"
              >
                <ChevronLeftIcon className="h-6 w-6" />
              </button>
              
              <button
                onClick={nextSpot}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-colors"
              >
                <ChevronRightIcon className="h-6 w-6" />
              </button>

              {/* Play/Pause Button for Videos */}
              {tourSpots[currentSpot].type === 'video' && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <motion.button
                    onClick={togglePlay}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white p-6 rounded-full transition-colors"
                  >
                    {isPlaying ? (
                      <PauseIcon className="h-12 w-12" />
                    ) : (
                      <PlayIcon className="h-12 w-12" />
                    )}
                  </motion.button>
                </div>
              )}

              {/* Media Type Indicator */}
              <div className="absolute top-4 right-4">
                <span className="bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                  {tourSpots[currentSpot].type === 'video' ? '🎥 Video' : '📸 Photo'}
                </span>
              </div>

              {/* Info Overlay */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                <h3 className="text-2xl font-bold text-white mb-2">
                  {tourSpots[currentSpot].name}
                </h3>
                <p className="text-gray-200">
                  {tourSpots[currentSpot].description}
                </p>
              </div>
            </div>

            {/* Thumbnails */}
            <div className="p-6">
              <div className="flex space-x-4 overflow-x-auto">
                {tourSpots.map((spot, index) => (
                  <button
                    key={spot.id}
                    onClick={() => handleSpotClick(index)}
                    className={`flex-shrink-0 relative w-20 h-16 rounded-lg overflow-hidden transition-all ${
                      index === currentSpot ? 'ring-2 ring-cyan-400' : 'opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={spot.thumbnail}
                      alt={spot.name}
                      className="w-full h-full object-cover"
                    />
                    {/* Video indicator */}
                    {spot.type === 'video' && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <PlayIcon className="h-4 w-4 text-white" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Progress indicator */}
            <div className="px-6 pb-4">
              <div className="flex justify-between items-center text-sm text-gray-400">
                <span>{currentSpot + 1} of {tourSpots.length}</span>
                <span>Use arrow keys to navigate</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
