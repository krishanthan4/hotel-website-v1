'use client';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { toast } from 'sonner';
import Header from '../../components/Layout/Header';
import Footer from '../../components/Layout/Footer';
import { addContactMessage } from '../../lib/storage';
import { MapPinIcon, PhoneIcon, EnvelopeIcon, ClockIcon } from '@heroicons/react/24/outline';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    service: 'general'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Simulate email sending delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Store the message
      const message = addContactMessage(formData);
      
      // Simulate sending email (in real app, this would be an API call)
      console.log('Sending email to:', formData.email);
      console.log('Message stored with ID:', message.id);
      
      toast.success('Message sent successfully! We will get back to you within 24 hours.');
      toast.info(`Reference ID: ${message.id}`, {
        duration: 5000,
      });
      
      // Reset form
      setFormData({ name: '', email: '', phone: '', message: '', service: 'general' });
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-black text-white">
        {/* Contact Form Section */}
        <section className="pt-20 pb-10 px-6">
          <div className="max-w-7xl mx-auto">
            <motion.div
              className="text-center mb-16"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-white via-cyan-200 to-blue-400 bg-clip-text text-transparent">
                Contact Our Concierge
              </h1>
              <p className="text-xl text-gray-300">
                Let us help you plan the perfect luxury experience at Azure Bay Resort
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Information */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="space-y-8"
              >
                <h2 className="text-3xl font-bold text-cyan-400 mb-6">Get in Touch</h2>
                
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <MapPinIcon className="h-6 w-6 text-cyan-400 mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1">Resort Address</h3>
                      <p className="text-gray-300">123 Paradise Beach Drive<br />Maldives Island, MA 12345</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <PhoneIcon className="h-6 w-6 text-cyan-400 mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1">Phone</h3>
                      <p className="text-gray-300">+1 (555) 123-4567</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <EnvelopeIcon className="h-6 w-6 text-cyan-400 mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1">Email</h3>
                      <p className="text-gray-300">info@azurebayresort.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4">
                    <ClockIcon className="h-6 w-6 text-cyan-400 mt-1" />
                    <div>
                      <h3 className="font-semibold mb-1">Concierge Hours</h3>
                      <p className="text-gray-300">24/7 Available<br />Always here to assist you</p>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Contact Form */}
              <motion.form
                onSubmit={handleSubmit}
                className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl p-8 backdrop-blur-sm border border-white/10"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-lg focus:border-cyan-400 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-lg focus:border-cyan-400 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-lg focus:border-cyan-400 focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Service</label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-lg focus:border-cyan-400 focus:outline-none transition-colors"
                    >
                      <option value="general">General Inquiry</option>
                      <option value="booking">Room Booking</option>
                      <option value="concierge">Concierge Services</option>
                      <option value="spa">Spa Services</option>
                      <option value="dining">Dining Reservations</option>
                    </select>
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    required
                    className="w-full px-4 py-3 bg-black/30 border border-white/20 rounded-lg focus:border-cyan-400 focus:outline-none transition-colors resize-none"
                    placeholder="Tell us how we can help make your stay extraordinary..."
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
                  whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </motion.button>
              </motion.form>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-20 bg-gradient-to-r from-cyan-900/20 to-blue-900/20 backdrop-blur-sm">
          <div className="max-w-4xl mx-auto text-center px-6">
            <motion.h2 
              className="text-4xl font-bold mb-8"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              Visit Our Resort
            </motion.h2>
            <motion.p 
              className="text-xl text-gray-300 mb-8"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Experience luxury firsthand at our beachside paradise
            </motion.p>
            <motion.div
              className="grid md:grid-cols-3 gap-8 text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <div>
                <h3 className="text-2xl font-bold text-cyan-400 mb-2">50+</h3>
                <p className="text-gray-300">Luxury Suites</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-cyan-400 mb-2">24/7</h3>
                <p className="text-gray-300">Concierge Service</p>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-cyan-400 mb-2">4.9★</h3>
                <p className="text-gray-300">Guest Rating</p>
              </div>
            </motion.div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
