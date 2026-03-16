import { Container } from '@/components/shared/Container/Container'
import { cn } from '@/lib/utils'
import Image from 'next/image'
import Link from 'next/link'

export default function Footer() {
	const handleResetFilters = () => {
		setSelectedType({})
		setSelectedSubType({})
	}

	return (
		<footer className='bg-[#f5f5f6]'>
			<Container
				className={cn(
					'flex flex-col md:flex-row items-center justify-between p-7 gap-3'
				)}
			>
				<Link href='/' onClick={handleResetFilters}>
					<div className='flex items-center gap-4 mb-4 md:mb-0'>
						<Image
							src='/logo.svg'
							alt='Logo'
							width={100}
							height={100}
							className='w-auto h-auto md:w-[100px] md:h-[100px]'
							priority
						/>
					</div>
				</Link>
				<div className='flex flex-wrap gap-8 md:gap-4'>
					{/* <div className='flex flex-col'>
						<Link
							className='cursor-pointer hover:text-primary transition-colors'
							href='/delivery'
						>
							Доставка
						</Link>
					</div>
					<div className='flex flex-col'></div>
					<div className='flex flex-col'>
						<Link
							className='cursor-pointer hover:text-primary transition-colors'
							href='/contacts'
						>
							Контакты
						</Link>
					</div> */}
					<div className='flex flex-col'>
						<Link
							className='cursor-pointer hover:text-primary transition-colors'
							href='/privacy'
						>
							Политика конфиденциальности
						</Link>
					</div>
				</div>
				<div className='flex flex-col mb-4 md:mb-0'>
					<p className='text-sm'>
						Адрес: Красноярск, 2-ая Брянская 38, 2 этаж, офис/помещение 9
					</p>
					<p className='text-sm'>Телефон: +7 (993) 808-88-27</p>
				</div>
				<div className='hidden md:flex flex-col items-center gap-2'>
					<a
						href='https://t.me/hozdiscount'
						target='_blank'
						rel='noopener noreferrer'
						className='flex flex-col items-center hover:opacity-80 transition-opacity'
					>
						<Image
							src='/qrTg.svg'
							alt='Telegram канал'
							width={100}
							height={100}
							className='rounded-xl shadow-md'
						/>
						<span className='text-sm text-gray-600 mt-1'>Наш Telegram</span>
					</a>
				</div>
				<div className='flex md:hidden flex-col items-center gap-2'>
					<a
						href='https://t.me/hozdiscount'
						target='_blank'
						rel='noopener noreferrer'
						className='flex flex-col items-center hover:opacity-80 transition-opacity'
					>
						<Image
							src='/telegram.svg'
							alt='Telegram канал'
							width={50}
							height={50}
							className='rounded-xl shadow-md'
						/>
						<span className='text-sm text-gray-600 mt-1'>Наш Telegram</span>
					</a>
				</div>
			</Container>
		</footer>
	)
}
