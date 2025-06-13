'use client';

import { motion } from 'framer-motion';
import { StarIcon } from '@heroicons/react/24/solid';

const testimonials = [
  {
    name: 'Sarah Johnson',
    location: 'New York, USA',
    rating: 5,
    comment: 'Absolutely magical experience! The staff went above and beyond to make our honeymoon unforgettable. The ocean view suite was breathtaking.',
    image: '/api/placeholder/80/80',
    stayDate: 'June 2024'
  },
  {
    name: 'Marco Silva',
    location: 'São Paulo, Brazil',
    rating: 5,
    comment: 'Best family vacation ever! The kids loved the water sports, and we enjoyed the spa treatments. Perfect blend of adventure and relaxation.',
    image: '/api/placeholder/80/80',
    stayDate: 'July 2024'
  },
  {
    name: 'Emma Thompson',
    location: 'London, UK',
    rating: 5,
    comment: 'The dining experiences were exceptional. Every meal was a culinary journey. The sunset cruise was the highlight of our trip!',
    image: '/api/placeholder/80/80',
    stayDate: 'August 2024'
  },
  {
    name: 'Hiroshi Tanaka',
    location: 'Tokyo, Japan',
    rating: 5,
    comment: 'Impeccable service and attention to detail. The resort exceeded all our expectations. We will definitely be returning next year.',
    image: '/api/placeholder/80/80',
    stayDate: 'September 2024'
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 bg-blue-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Guest <span className="text-blue-200">Stories</span>
          </h2>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our guests have to say
            about their unforgettable experiences at Azure Bay Resort.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20"
            >
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gray-300 rounded-full mr-4"></div>
                <div>
                  <h4 className="text-lg font-semibold text-white">{testimonial.name}</h4>
                  <p className="text-blue-200 text-sm">{testimonial.location}</p>
                  <p className="text-blue-200 text-sm">{testimonial.stayDate}</p>
                </div>
              </div>

              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <StarIcon key={i} className="h-5 w-5 text-yellow-400" />
                ))}
              </div>

              <blockquote className="text-white text-lg leading-relaxed">
                "{testimonial.comment}"
              </blockquote>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-12"
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 inline-block">
            <div className="text-4xl font-bold text-white mb-2">4.9/5</div>
            <div className="text-blue-200 mb-2">Average Rating</div>
            <div className="text-sm text-blue-200">Based on 1,247 reviews</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
