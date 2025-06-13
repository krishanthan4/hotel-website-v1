'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { StarIcon, UserGroupIcon, WifiIcon } from '@heroicons/react/24/solid';
import { Bed, Eye, Home, Users, Bath, Coffee, Waves, ChefHat } from 'lucide-react';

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
		description: 'Luxurious suite with panoramic ocean views and private balcony.',
		category: 'suite',
		detailedFeatures: [
			{ name: 'King Bed', icon: Bed },
			{ name: 'Ocean View', icon: Eye },
			{ name: 'Private Balcony', icon: Home },
			{ name: 'Spa Bath', icon: Bath }
		]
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
		description: 'Exclusive villa with direct beach access and private pool.',
		category: 'villa',
		detailedFeatures: [
			{ name: 'Private Pool', icon: Waves },
			{ name: '3 Bedrooms', icon: Users },
			{ name: 'Butler Service', icon: Coffee },
			{ name: 'Chef Kitchen', icon: ChefHat }
		]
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
		description: 'Romantic pavilion perfect for watching spectacular sunsets.',
		category: 'room',
		detailedFeatures: [
			{ name: 'Queen Bed', icon: Bed },
			{ name: 'Garden View', icon: Eye },
			{ name: 'Mini Bar', icon: Coffee },
			{ name: 'Free WiFi', icon: WifiIcon }
		]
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
		description: 'Spacious family suite with dedicated kids area and entertainment.',
		category: 'suite',
		detailedFeatures: [
			{ name: '2 Bedrooms', icon: Users },
			{ name: 'Rooftop Terrace', icon: Home },
			{ name: 'Hot Tub', icon: Bath },
			{ name: 'City View', icon: Eye }
		]
	}
];

const categories = [
	{ id: 'all', name: 'All Rooms' },
	{ id: 'room', name: 'Deluxe Rooms' },
	{ id: 'suite', name: 'Suites' },
	{ id: 'villa', name: 'Villas' }
];

export default function RoomsSection() {
	const [selectedCategory, setSelectedCategory] = useState('all');

	const filteredRooms =
		selectedCategory === 'all'
			? rooms
			: rooms.filter(room => room.category === selectedCategory);

	return (
		<section id="rooms" className="py-20">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				{/* Category Filter */}
				<motion.div
					className="flex justify-center mb-12"
					initial={{ opacity: 0, y: 30 }}
					animate={{ opacity: 1, y: 0 }}
					transition={{ delay: 0.3 }}
				>
					<div className="flex space-x-4 bg-black/30 backdrop-blur-sm rounded-full p-2">
						{categories.map(category => (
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

				<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
					{filteredRooms.map((room, index) => (
						<motion.div
							key={room.id}
							initial={{ opacity: 0, y: 30 }}
							whileInView={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.6, delay: index * 0.1 }}
							className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-white/10 hover:border-cyan-400/50"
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
										<h3 className="text-2xl font-bold text-white mb-2">
											{room.name}
										</h3>
										<p className="text-gray-300 mb-3">{room.description}</p>
									</div>
									<div className="text-right">
										<div className="text-3xl font-bold text-cyan-400">
											{room.price}
										</div>
										<div className="text-sm text-gray-400">per night</div>
									</div>
								</div>

								<div className="flex items-center space-x-4 mb-4 text-sm text-gray-300">
									<div className="flex items-center space-x-1">
										<UserGroupIcon className="h-4 w-4" />
										<span>{room.capacity}</span>
									</div>
									<div className="flex items-center space-x-1">
										<WifiIcon className="h-4 w-4" />
										<span>{room.size}</span>
									</div>
								</div>

								<div className="grid grid-cols-2 gap-2 mb-6">
									{room.detailedFeatures.map((feature, idx) => {
										const IconComponent = feature.icon;
										return (
											<motion.div
												key={idx}
												className="flex items-center text-sm text-gray-300"
												initial={{ opacity: 0, x: -20 }}
												animate={{ opacity: 1, x: 0 }}
												transition={{ delay: 0.5 + idx * 0.1 }}
											>
												<IconComponent
													size={16}
													className="text-cyan-400 mr-2"
												/>
												{feature.name}
											</motion.div>
										);
									})}
								</div>

								<div className="flex space-x-3">
									<motion.button
										whileHover={{ scale: 1.02 }}
										whileTap={{ scale: 0.98 }}
										className="flex-1 bg-cyan-600 hover:bg-cyan-700 text-white py-3 rounded-lg font-semibold transition-colors duration-200"
									>
										Book Now
									</motion.button>
									<motion.button
										whileHover={{ scale: 1.02 }}
										whileTap={{ scale: 0.98 }}
										className="px-6 border border-cyan-600 text-cyan-600 hover:bg-cyan-50 py-3 rounded-lg font-semibold transition-colors duration-200"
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
