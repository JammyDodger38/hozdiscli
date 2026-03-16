'use client'

import { motion } from 'framer-motion'
import { AlertCircle, Clock, Wrench } from 'lucide-react'

export default function MaintenancePage() {
	return (
		<div className='min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 text-white overflow-hidden'>
			<div className='absolute inset-0 z-0'>
				<svg className='w-full h-full' xmlns='http://www.w3.org/2000/svg'>
					<defs>
						<linearGradient id='grad1' x1='0%' y1='0%' x2='100%' y2='100%'>
							<stop offset='0%' stopColor='#8B5CF6' stopOpacity='0.7'>
								<animate
									attributeName='stop-color'
									values='#8B5CF6; #EC4899; #EF4444; #8B5CF6'
									dur='10s'
									repeatCount='indefinite'
								/>
							</stop>
							<stop offset='100%' stopColor='#EC4899' stopOpacity='0.7'>
								<animate
									attributeName='stop-color'
									values='#EC4899; #EF4444; #8B5CF6; #EC4899'
									dur='10s'
									repeatCount='indefinite'
								/>
							</stop>
						</linearGradient>
					</defs>
					<rect width='100%' height='100%' fill='url(#grad1)' />
				</svg>
			</div>

			<motion.div
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.8 }}
				className='z-10 bg-white bg-opacity-20 backdrop-filter backdrop-blur-lg rounded-xl p-8 max-w-md w-full shadow-2xl'
			>
				<motion.div
					animate={{ rotate: 360 }}
					transition={{
						duration: 5,
						repeat: Number.POSITIVE_INFINITY,
						ease: 'linear',
					}}
					className='w-24 h-24 mx-auto mb-6'
				>
					<Wrench size={96} className='text-white' />
				</motion.div>

				<h1 className='text-4xl font-bold text-center mb-4'>
					Технические работы
				</h1>

				<p className='text-center mb-6'>
					Мы совершенствуем наш сайт, чтобы сделать его еще лучше для вас.
					Пожалуйста, вернитесь чуть позже.
				</p>

				<div className='flex justify-center space-x-4 mb-6'>
					<div className='flex items-center'>
						<Clock className='mr-2' />
						<span>Ориентировочное время: 2 часа</span>
					</div>
				</div>

				<motion.div
					initial={{ scale: 0.5, opacity: 0 }}
					animate={{ scale: 1, opacity: 1 }}
					transition={{ delay: 0.5, duration: 0.5 }}
					className='bg-white bg-opacity-30 rounded-lg p-4'
				>
					<div className='flex items-center text-yellow-300 mb-2'>
						<AlertCircle className='mr-2' />
						<span className='font-semibold'>Важно</span>
					</div>
					<p className='text-sm'>
						Если у вас возникли срочные вопросы, пожалуйста, свяжитесь с нами по
						адресу support@example.com
					</p>
				</motion.div>
			</motion.div>
		</div>
	)
}
