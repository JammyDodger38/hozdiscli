import AdaptiveMenu from '@/components/features/Menu/AdaptiveMenu'
import { ProfileButton } from '@/components/features/ProfileButton/ProfileButton'
import SearchInput from '@/components/features/SearchInput/SearchInput'
import { AuthModal } from '@/components/modals/AuthModal/AuthModal'
import { Container } from '@/components/shared/Container/Container'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useProductStore } from '@/store/ProductStore'
import { ArrowRight, Copy, MapPin, Phone, ShoppingCart, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useMemo, useState } from 'react'
import toast from 'react-hot-toast'

export default function Header({
	hasSearch = true,
	hasCart = true,
	className,
}) {
	const { basket, selectedType, setSelectedType, setSelectedSubType } =
		useProductStore()
	const router = useRouter()
	const [openAuthModal, setOpenAuthModal] = React.useState(false)
	const [menuActive, setMenuActive] = React.useState(false)

	const [showInfo, setShowInfo] = useState(false)

	const handleCopy = text => {
		navigator.clipboard.writeText(text)
		toast.success('Cкопировано!')
	}

	const handleResetFilters = () => {
		setSelectedType({})
		setSelectedSubType({})
	}

	const costBasket = useMemo(() => {
		const total = basket?.reduce((sum, item) => sum + item.cost, 0) || 0

		// Используем Intl.NumberFormat для компактного форматирования
		return new Intl.NumberFormat('en-US', {
			notation: 'compact',
			compactDisplay: 'short', // Сокращённый стиль: "K", "M"
		}).format(total)
	}, [basket])

	// React.useEffect(() => {
	// 	let toastMessage = ''

	// 	if (searchParams.has('paid')) {
	// 		toastMessage = 'Заказ успешно оплачен! Информация отправлена на почту.'
	// 	}

	// 	if (searchParams.has('verified')) {
	// 		toastMessage = 'Почта успешно подтверждена!'
	// 	}

	// 	if (toastMessage) {
	// 		setTimeout(() => {
	// 			router.replace('/')
	// 			toast.success(toastMessage, {
	// 				duration: 3000,
	// 			})
	// 		}, 1000)
	// 	}
	// }, [])

	return (
		<header className={cn('border border-b', className)}>
			<Container className='relative flex flex-wrap items-center justify-between px-4 md:px-0 py-4 gap-4 md:py-8'>
				<Link
					href='/'
					onClick={handleResetFilters}
					className='flex items-center gap-2'
				>
					<Image
						src='/logo.svg'
						alt='Logo'
						width={50}
						height={50}
						className='w-auto h-[70px] md:w-[100px] md:h-[100px]'
						priority
					/>

					<div className='hidden md:block'>
						<h1 className='text-xl md:text-2xl uppercase font-black'>
							ХозДисконт
						</h1>
						<p className='text-xs md:text-sm leading-3'>
							Оптово-розничный интернет дискаунтер
						</p>
						<p className='text-xs md:text-sm text-gray-400 leading-3'>
							Лучшие цены
						</p>
					</div>
				</Link>
				<div className='flex items-center gap-2'>
					{/* Кнопка меню */}
					{/* <Button
						variant='secondary'
						className='py-2 px-4 md:py-8 md:px-6'
						onClick={() => setMenuActive(!menuActive)}
					>
						<Menu size={20} className='mr-1 md:size-25' />
					</Button> */}
					<AdaptiveMenu />
					{/* <MenuList active={menuActive} setActive={setMenuActive} /> */}
				</div>

				{/* Логотип */}

				{/* Поисковая строка */}
				<div className='w-full min-w-[300px] order-last lg:order-none md:flex-1 md:mx-10'>
					<SearchInput className='w-full' />
				</div>
				<div className='hidden md:flex flex-col items-end text-sm text-gray-700'>
					<div className='flex items-center gap-2 '>
						<MapPin size={16} className='text-primary' />
						<span>Красноярск, 2-ая Брянская 38, 2 этаж, офис/помещение 9</span>
					</div>
					<div className='flex items-center gap-2'>
						<Phone size={16} className='text-primary' />
						+7 (993) 808-88-27
					</div>
				</div>
				<div className='md:hidden relative'>
					<Button
						variant='secondary'
						size='icon'
						onClick={() => setShowInfo(!showInfo)}
					>
						<Phone size={18} />
					</Button>

					{showInfo && (
						<div className='fixed top-[50%] left-1/2 -translate-x-1/2 translate-y-[-50%] bg-white shadow-xl rounded-xl p-4 w-[80%] z-50'>
							<button
								onClick={() => setShowInfo(false)}
								className='absolute top-2 right-2 text-gray-400 hover:text-gray-600'
							>
								<X size={24} />
							</button>

							<div className='mt-8'>
								<p className='text-sm font-medium mb-1 text-gray-600'>Адрес:</p>
								<div className='flex items-center justify-between'>
									<span className='text-sm'>
										Красноярск, 2-ая Брянская 38, 2 этаж, офис/помещение 9
									</span>
									<button
										onClick={() =>
											handleCopy(
												'Красноярск, 2-ая Брянская 38, 2 этаж, офис/помещение 9'
											)
										}
										className='text-gray-500 hover:text-primary'
									>
										<Copy size={20} />
									</button>
								</div>
							</div>

							<div className='mt-3'>
								<p className='text-sm font-medium mb-1 text-gray-600'>
									Телефон:
								</p>
								<div className='flex items-center justify-between'>
									<a
										href='tel:+79938088827'
										className='text-sm text-primary font-semibold'
									>
										+7 (993) 808-88-27
									</a>
									<button
										onClick={() => handleCopy('+79938088827')}
										className='text-gray-500 hover:text-primary'
									>
										<Copy size={20} />
									</button>
								</div>
							</div>
						</div>
					)}
				</div>
				{/* Кнопки профиля и корзины */}
				<div className='flex items-center gap-3 order-2 md:order-none'>
					<AuthModal
						open={openAuthModal}
						onClose={() => setOpenAuthModal(false)}
					/>
					<ProfileButton onClickSignIn={() => setOpenAuthModal(true)} />

					<div>
						<Button
							className='group relative'
							onClick={() => router.push('/basket')}
						>
							{/* Сумма */}
							<b className='text-sm md:text-base'>{costBasket}</b>
							<span className='hidden md:block h-full w-[1px] bg-white/30 mx-2 md:mx-3' />
							<div className='hidden md:flex items-center gap-1 transition duration-300 group-hover:opacity-0'>
								<ShoppingCart size={16} className='relative' strokeWidth={2} />
								<b>{basket.length}</b>
							</div>
							<ArrowRight
								size={20}
								className='absolute right-3 md:right-5 transition duration-300 -translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 hidden md:block'
							/>
						</Button>
					</div>
				</div>
			</Container>
		</header>
	)
}
