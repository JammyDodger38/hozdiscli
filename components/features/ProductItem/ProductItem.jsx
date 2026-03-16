import { Button } from '@/components/ui/button'
import { createBasket } from '@/lib/basketApi'
import { createBasketItem, updateBasketItem } from '@/lib/basketUtils'
import { wrappingCost } from '@/lib/utils'
import { useProductStore } from '@/store/ProductStore'
import { useUserStore } from '@/store/UserStore'
import { ShoppingCart } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect } from 'react'
import toast from 'react-hot-toast'

export default function ProductItem({ device }) {
	const { user, isAuth } = useUserStore()
	const { basket, setBasket } = useProductStore()

	const editImgUrl = url => {
		return url.substring(url.lastIndexOf('/') + 1)
	}

	const getLocalCart = () => JSON.parse(localStorage.getItem('cartHDC') || '[]')
	const saveLocalCart = cart => {
		localStorage.setItem('cartHDC', JSON.stringify(cart))
		if (basket) {
			setBasket(cart)
		}
	}

	// Добавление в корзину для аутентифицированных пользователей
	const addToAuthBasket = async (device, user) => {
		try {
			// Отправка данных на сервер
			const data = await createBasket({
				userId: user.id,
				productId: device.id,
				cost: wrappingCost(device.price, 1, user.opt),
			})

			// Обновление состояния корзины
			const updatedBasket = data.map(item => ({
				idRow: item.id,
				count: item.count,
				cost: item.cost,
				...item, // Перенос остальных свойств
			}))
			setBasket(updatedBasket)

			toast.success('Товар добавлен в корзину!')
		} catch (error) {
			console.error('Ошибка добавления в корзину:', error)
			toast.error('Ошибка добавления в корзину')
		}
	}

	// Добавление в корзину для неаутентифицированных пользователей
	const addToLocalBasket = (device, userOpt) => {
		const basket = getLocalCart()
		const productIndex = basket.findIndex(item => item.id === device.id)

		if (productIndex !== -1) {
			const updatedItem = updateBasketItem(
				basket[productIndex],
				basket[productIndex].count + 1
			)

			basket[productIndex] = updatedItem
		} else {
			// Товара нет в корзине: добавляем новый
			basket.push(createBasketItem(device, userOpt))
		}

		saveLocalCart(basket)
		toast.success('Товар добавлен в корзину!')
	}

	const addProductCard = async ({ isAuth, user, device }) => {
		if (isAuth) {
			// Добавление в корзину для аутентифицированных пользователей
			await addToAuthBasket(device, user)
		} else {
			// Добавление в корзину для неаутентифицированных пользователей
			addToLocalBasket(device, user.opt)
		}
	}

	const handleClickBasket = async e => {
		e.preventDefault()
		await addProductCard({
			isAuth,
			user,
			device,
			setBasket,
		})
	}

	useEffect(() => {
		console.log('device.img', device.img)
	}, [device.img])

	return (
		<Link
			href={`/product/${device.id}`}
			className='bg-white rounded-lg shadow-md overflow-hidden flex flex-col h-full'
		>
			<div className='relative h-48'>
				{device.img &&
				!device.img.includes('NONE') &&
				!device.img.includes('hozkomplekt') ? (
					<Image
						src={device.img}
						alt={device.name}
						fill
						sizes='(max-width: 768px) 100vw, (max-width: 1200px) 33vw, 20vw'
						priority
						className='object-contain'
					/>
				) : (
					<div className='flex items-center justify-center h-48 bg-gray-100 text-gray-600  rounded-md shadow'>
						Фото не загружено
					</div>
				)}
			</div>
			<div className='p-4 flex flex-col flex-grow'>
				<h3 className='text-lg font-semibold line-clamp-2 mb-2'>
					{device.name}
				</h3>
				<div className='flex-grow flex flex-col justify-end'>
					<p
						className={`text-sm mb-2 ${
							device.availability ? 'text-green-600' : 'text-red-600'
						}`}
					>
						{device.availability ? 'Есть в наличии' : 'Нет в наличии'}
					</p>
					<div className='flex justify-between items-center'>
						<span className='text-xl font-bold'>
							{new Intl.NumberFormat('ru', {
								style: 'currency',
								currency: 'RUB',
								minimumFractionDigits: 0,
							}).format(wrappingCost(device.price, 1, user.opt))}
						</span>
						<Button size='icon' variant='outline' onClick={handleClickBasket}>
							<ShoppingCart className='h-4 w-4' />
							<span className='sr-only'>Добавить в корзину</span>
						</Button>
					</div>
				</div>
			</div>
		</Link>

		/* <div
				className={cn('p-4 border rounded-lg shadow-lg', styles.productItem)}
			>
				<Link href={`#`} passHref>
					<div className='flex flex-col items-center justify-between'>
						{device.img && !device.img.includes('NONE') ? (
							<img
								className={cn(styles.productImg)}
								alt={device.name}
								src={
									device.img.includes('hozkomplekt')
										? `https://хозоптсклад.рф/images/${editImgUrl(device.img)}`
										: device.img
								}
								width={200}
								height={200}
								onError={({ currentTarget }) => {
									currentTarget.onerror = null
									currentTarget.src = `//images.weserv.nl?url=${device.img}`
								}}
							/>
						) : (
							<span className='flex justify-center items-center w-56 h-56 border-2 border-gray-300'>
								<span className='text-center'>Фото не загружено</span>
							</span>
						)}
					</div>
					<div className='mt-4 text-center'>
						<h3 className={cn('text-sm font-medium', styles.productName)}>
							{device.name}
						</h3>
						<div
							className={cn(
								`text-sm ${
									device.availability ? 'text-green-500' : 'text-red-500'
								}`,
								styles.productAvail
							)}
						>
							{device.availability ? 'Есть в наличии' : 'Нет в наличии'}
						</div>
						<div
							className={cn(
								'flex justify-between items-center mt-2',
								styles.productPrice
							)}
						>
							<span className='text-lg font-bold'>
								{user.opt
									? `${Math.round(
											wrappingCost(device.price, 1, user.opt)
									  )} руб.`
									: `${device.price} руб.`}
							</span>
							<button
								className={cn(
									'p-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90',
									styles.circleCard
								)}
								onClick={e => {
									e.preventDefault()
									handleClickOutside(e)
								}}
							>
								<ShoppingBasket
									alt='card'
									className={cn('w-6 h-6 ', styles.imageCard)}
								/>
							</button>
						</div>
					</div>
				</Link>
			</div> */
	)
}
