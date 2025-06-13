'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { StarIcon, UserGroupIcon, WifiIcon } from '@heroicons/react/24/solid';
import { Bed, Eye, Home, Users, Bath, Coffee, Waves, ChefHat } from 'lucide-react';
import BookingModal from '../BookingModal';
import RoomDetailsModal from '../RoomDetailsModal';

const rooms = [
	{
		id: 1,
		name: 'Ocean Vista Suite',
		price: '$450',
		image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=600&h=400&fit=crop',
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
		],
		amenities: ['Free WiFi', 'Room Service', 'Minibar', 'Safe', 'Air Conditioning', 'Balcony'],
		gallery: [
			'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&h=600&fit=crop',
			'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800&h=600&fit=crop',
			'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&h=600&fit=crop'
		]
	},
	{
		id: 2,
		name: 'Beachfront Villa',
		price: '$750',
		image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&h=400&fit=crop',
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
		],
		amenities: ['Private Pool', 'Beach Access', 'Butler Service', 'Full Kitchen', 'Laundry', 'Parking'],
		gallery: [
			'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop',
			'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=600&fit=crop',
			'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&h=600&fit=crop'
		]
	},
	{
		id: 3,
		name: 'Sunset Pavilion',
		price: '$320',
		image: 'https://images.unsplash.com/photo-1561501900-3701fa6a0864?w=600&h=400&fit=crop',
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
		],
		amenities: ['Garden View', 'Spa Bath', 'Minibar', 'WiFi', 'Room Service', 'Turndown Service'],
		gallery: [
			'https://images.unsplash.com/photo-1561501900-3701fa6a0864?w=800&h=600&fit=crop',
			'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop',
			'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop'
		]
	},
	{
		id: 4,
		name: 'Family Retreat',
		price: '$580',
		image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=600&h=400&fit=crop',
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
		],
		amenities: ['Kids Zone', 'Family Entertainment', 'Kitchenette', 'Living Area', 'Game Console', 'Babysitting'],
		gallery: [
			'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800&h=600&fit=crop',
			'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop',
			'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800&h=600&fit=crop'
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
	const [selectedRoom, setSelectedRoom] = useState<any>(null);
	const [showBookingModal, setShowBookingModal] = useState(false);
	const [showDetailsModal, setShowDetailsModal] = useState(false);

	const filteredRooms =
		selectedCategory === 'all'
			? rooms
			: rooms.filter(room => room.category === selectedCategory);

	const handleBookRoom = (room: any) => {
		setSelectedRoom(room);
		setShowBookingModal(true);
		toast.info(`Starting booking process for ${room.name}`);
	};

	const handleViewDetails = (room: any) => {
		setSelectedRoom(room);
		setShowDetailsModal(true);
		toast.info(`Viewing details for ${room.name}`);
	};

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
							<div className="relative h-64 overflow-hidden">
								<img
									src={room.image}
									alt={room.name}
									className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
								/>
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
										onClick={() => handleBookRoom(room)}
										whileHover={{ scale: 1.02 }}
										whileTap={{ scale: 0.98 }}
										className="flex-1 bg-cyan-600 hover:bg-cyan-700 text-white py-3 rounded-lg font-semibold transition-colors duration-200"
									>
										Book Now
									</motion.button>
									<motion.button
										onClick={() => handleViewDetails(room)}
										whileHover={{ scale: 1.02 }}
										whileTap={{ scale: 0.98 }}
										className="px-6 border border-cyan-600 text-cyan-600 hover:bg-cyan-50 hover:text-cyan-700 py-3 rounded-lg font-semibold transition-colors duration-200"
									>
										View Details
									</motion.button>
								</div>
							</div>
						</motion.div>
					))}
				</div>
			</div>

			{/* Booking Modal */}
			<BookingModal
				isOpen={showBookingModal}
				onClose={() => setShowBookingModal(false)}
				room={selectedRoom}
			/>

			{/* Room Details Modal */}
			<RoomDetailsModal
				isOpen={showDetailsModal}
				onClose={() => setShowDetailsModal(false)}
				room={selectedRoom}
				onBook={() => {
					setShowDetailsModal(false);
					setShowBookingModal(true);
				}}
			/>
		</section>
	);
}
