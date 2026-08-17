import { Facebook, Instagram, Twitter, Mail, Phone, MapPin, Heart } from "lucide-react";

const Footer = () => {
	return (
		<footer className='relative z-10 mt-24 border-t border-emerald-500/30 bg-gradient-to-b from-gray-900 to-black'>
			<div className='absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-400 to-transparent' />

			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14'>
				<div className='grid grid-cols-1 md:grid-cols-4 gap-10'>
					{/* Brand */}
					<div>
						<h3 className='text-2xl font-bold text-emerald-400 mb-3'>E-Commerce</h3>
						<p className='text-gray-400 text-sm leading-relaxed'>
							Your trusted online store for quality products, fast delivery, and secure payments.
						</p>
						<div className='flex gap-3 mt-5'>
							<a href='#' className='p-2 rounded-full bg-gray-800 hover:bg-emerald-600 transition-colors duration-300'>
								<Facebook size={18} className='text-white' />
							</a>
							<a href='#' className='p-2 rounded-full bg-gray-800 hover:bg-emerald-600 transition-colors duration-300'>
								<Instagram size={18} className='text-white' />
							</a>
							<a href='#' className='p-2 rounded-full bg-gray-800 hover:bg-emerald-600 transition-colors duration-300'>
								<Twitter size={18} className='text-white' />
							</a>
						</div>
					</div>

					{/* Quick Links */}
					<div>
						<h4 className='text-lg font-semibold text-white mb-4'>Quick Links</h4>
						<ul className='space-y-2 text-sm text-gray-400'>
							<li><a href='/' className='hover:text-emerald-400 transition-colors'>Home</a></li>
							<li><a href='/cart' className='hover:text-emerald-400 transition-colors'>Cart</a></li>
							<li><a href='#' className='hover:text-emerald-400 transition-colors'>About Us</a></li>
							<li><a href='#' className='hover:text-emerald-400 transition-colors'>Privacy Policy</a></li>
						</ul>
					</div>

					{/* Categories */}
					<div>
						<h4 className='text-lg font-semibold text-white mb-4'>Categories</h4>
						<ul className='space-y-2 text-sm text-gray-400'>
							<li><a href='/category/cigarettes' className='hover:text-emerald-400 transition-colors'>Cigarettes</a></li>
							<li><a href='/category/wine' className='hover:text-emerald-400 transition-colors'>Wine</a></li>
							<li><a href='/category/vodka' className='hover:text-emerald-400 transition-colors'>Vodka</a></li>
							<li><a href='/category/vapes' className='hover:text-emerald-400 transition-colors'>Vapes</a></li>
						</ul>
					</div>

					{/* Contact */}
					<div>
						<h4 className='text-lg font-semibold text-white mb-4'>Contact Us</h4>
						<ul className='space-y-3 text-sm text-gray-400'>
							<li className='flex items-center gap-2'>
								<MapPin size={16} className='text-emerald-400 shrink-0' />
								Faisalabad, Punjab, Pakistan
							</li>
							<li className='flex items-center gap-2'>
								<Phone size={16} className='text-emerald-400 shrink-0' />
								+92 300 0000000
							</li>
							<li className='flex items-center gap-2'>
								<Mail size={16} className='text-emerald-400 shrink-0' />
								support@ecommerce.com
							</li>
						</ul>
					</div>
				</div>

				<div className='mt-12 border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4'>
					<p className='text-gray-500 text-sm text-center'>
						&copy; {new Date().getFullYear()} E-Commerce. All rights reserved.
					</p>
					<p className='flex items-center gap-1 text-sm text-gray-400'>
						Developed with <Heart size={14} className='text-emerald-400 fill-emerald-400' /> by{" "}
						<span className='text-emerald-400 font-semibold'>Muhammad Mohsin</span>
					</p>
				</div>
			</div>
		</footer>
	);
};

export default Footer;