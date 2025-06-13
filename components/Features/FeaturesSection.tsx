'use client';

import { motion } from 'framer-motion';
import { 
  WifiIcon, 
  BuildingOfficeIcon, 
  SparklesIcon,
  HeartIcon,
  GiftIcon,
  TruckIcon
} from '@heroicons/react/24/outline';

const features = [
  {
    icon: WifiIcon,
    title: 'Free Wi-Fi',
    description: 'High-speed internet throughout the resort'
  },
  {
    icon: BuildingOfficeIcon,
    title: 'Ocean View Rooms',
    description: 'Breathtaking views from every room'
  },
  {
    icon: SparklesIcon,
    title: 'Spa & Wellness',
    description: 'World-class spa treatments and fitness center'
  },
  {
    icon: HeartIcon,
    title: '24/7 Concierge',
    description: 'Dedicated staff to assist you anytime'
  },
  {
    icon: GiftIcon,
    title: 'All-Inclusive',
    description: 'Meals, drinks, and activities included'
  },
  {
    icon: TruckIcon,
    title: 'Airport Transfer',
    description: 'Complimentary transportation service'
  }
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export default function FeaturesSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Luxury <span className="text-blue-600">Features</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience unparalleled luxury with our world-class amenities and services
            designed to make your stay extraordinary.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={item}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 group"
            >
              <div className="flex items-center justify-center w-16 h-16 bg-blue-100 rounded-2xl mb-6 group-hover:bg-blue-200 transition-colors duration-300">
                <feature.icon className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
