'use client'
import { OrderModal } from '@/components/modals/OrderModal/OrderModal'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table'
import {
	deleteAllBasketProduct,
	deleteBasketProduct,
	editBasketProduct,
} from '@/lib/basketApi'
import { updateBasketItem } from '@/lib/basketUtils'
import { createOrder } from '@/lib/orderApi'
import { useProductStore } from '@/store/ProductStore'
import { useUserStore } from '@/store/UserStore'
import { Trash2 } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useRef, useState } from 'react'
import toast from 'react-hot-toast'

export default function page() {
	const { basket, setBasket } = useProductStore()
	const { user, isAuth } = useUserStore()
	const [isModalOpen, setIsModalOpen] = useState(false)
	const [tempValues, setTempValues] = useState({})
	const [sumPrice, setSumPrice] = useState(0)
	const [addPhoneVisible, setAddPhoneVisible] = useState(false)
	const router = useRouter()
	const quantityTimeoutsRef = useRef({})

	// Очистка таймеров при размонтировании — предотвращает утечку памяти и setState после unmount
	useEffect(() => {
		return () => {
			Object.values(quantityTimeoutsRef.current).forEach(id => clearTimeout(id))
			quantityTimeoutsRef.current = {}
		}
	}, [])

	const handleClearCart = () => {
		setBasket([]) // Очищаем корзину
		deleteAllBasketProduct(user.id) // Очищаем корзину на сервере
	}

	const costBasket = useMemo(() => {
		const total = basket?.reduce((sum, item) => sum + item.cost, 0) || 0

		return total
	}, [basket])

	const handleDeleteProduct = async productId => {
		if (isAuth) {
			try {
				await deleteBasketProduct(productId)
				// Обновление корзины в Zustand после успешного удаления
				const updatedBasket = basket.filter(item => item.id !== productId)
				setBasket(updatedBasket)
				toast.success('Товар успешно удален из корзины')
			} catch (error) {
				toast.error('Ошибка при удалении товара из корзины:', error)
			}
		} else {
			let basketFromLocalStorage = JSON.parse(
				localStorage.getItem('cartHDC') || '[]'
			)

			basketFromLocalStorage = basketFromLocalStorage.filter(
				item => item?.id !== productId
			)

			// Сохраняем обновленную корзину в localStorage
			localStorage.setItem('cartHDC', JSON.stringify(basketFromLocalStorage))

			setBasket(basketFromLocalStorage)
			toast.success('Товар успешно удален из корзины')
		}
	}

	const handleQuantityChange = async (productId, newCount) => {
		const parsedCount = parseInt(newCount, 10) // Преобразуем значение в число

		if (isNaN(parsedCount) || parsedCount <= 0) {
			return
		}

		if (isAuth) {
			try {
				const basketProduct = {
					productId,
					userId: user.id,
					count: parsedCount,
				}
				const updatedBasket = await editBasketProduct(basketProduct)

				if (updatedBasket && Array.isArray(updatedBasket)) {
					setBasket(updatedBasket)
				} else {
					console.error('Ошибка обновления корзины:', updatedBasket)
				}
			} catch (error) {
				console.error('Ошибка при изменении количества товара:', error)
			}
		} else {
			let basketFromLocalStorage = JSON.parse(
				localStorage.getItem('cartHDC') || '[]'
			)
			const productIndex = basketFromLocalStorage.findIndex(
				item => item.id === productId
			)

			if (productIndex !== -1) {
				const updatedItem = updateBasketItem(
					basketFromLocalStorage[productIndex],
					parsedCount,
					user.opt
				)
				basketFromLocalStorage[productIndex] = updatedItem
				localStorage.setItem('cartHDC', JSON.stringify(basketFromLocalStorage))
				setBasket(basketFromLocalStorage)
			}
		}
	}

	const handleOrderSubmit = async data => {
		const messageOrder = await createOrder(data)

		setIsModalOpen(false)

		if (messageOrder) {
			toast.success('Заказ успешно создан')
		}
	}

	return (
		<div className='container mx-auto py-10 px-4 sm:px-6 lg:px-8'>
			<h1 className='text-2xl font-bold mb-5'>Корзина</h1>
			<div className='hidden md:block border rounded-lg overflow-hidden'>
				<Table>
					<TableHeader className='bg-background sticky top-0 z-10'>
						<TableRow>
							<TableHead className='w-[50px]'>Удалить</TableHead>
							<TableHead className='w-[100px]'>Артикул</TableHead>
							<TableHead className='w-[100px]'>Изображение</TableHead>
							<TableHead>Наименование</TableHead>
							<TableHead className='w-[100px]'>Кол-во</TableHead>
							<TableHead className='w-[100px] text-right'>Цена</TableHead>
						</TableRow>
					</TableHeader>
				</Table>
				<ScrollArea className='h-[400px]'>
					<Table>
						<TableBody>
							{basket?.map((item, index) => (
								<TableRow key={`${item.id}-${index}`}>
									<TableCell>
										<Button
											variant='ghost'
											size='icon'
											onClick={() => handleDeleteProduct(item.id)}
										>
											<Trash2 className='h-4 w-4' />
										</Button>
									</TableCell>
									<TableCell>
										<Link
											href={`/product/${item.product?.id || item.id}`}
											className='hover:underline'
										>
											{item.product?.article || item.article}
										</Link>
									</TableCell>
									<TableCell>
										<Link href={`/product/${item.product?.id || item.id}`}>
											<Image
												src={item.product?.img || item.img || '/no-image.png'}
												alt={item.product?.name || item.name}
												width={50}
												height={50}
												className='object-cover'
											/>
										</Link>
									</TableCell>
									<TableCell>
										<Link
											href={`/product/${item.product?.id || item.id}`}
											className='hover:underline'
										>
											{item.product?.name || item.name}
										</Link>
									</TableCell>
									<TableCell>
										<Input
											type='text'
											value={
												tempValues[item.product?.id || item.id] ?? item.count
											} // Используем временное значение или текущее количество
											onChange={e => {
												const newValue = e.target.value.trim() // Получаем новое значение
												setTempValues(prev => ({
													...prev,
													[item.product?.id || item.id]: newValue, // Сохраняем временное значение
												}))

												// Если значение не пустое, применяем изменения через секунду
												if (newValue !== '') {
													const id = item.product?.id || item.id
													if (quantityTimeoutsRef.current[id] != null) {
														clearTimeout(quantityTimeoutsRef.current[id])
													}
													quantityTimeoutsRef.current[id] = setTimeout(() => {
														delete quantityTimeoutsRef.current[id]
														handleQuantityChange(id, newValue)
													}, 1000)
												}
											}}
											onBlur={() => {
												const tempValue =
													tempValues[item.product?.id || item.id]

												// Если поле пустое, возвращаем предыдущее значение
												if (tempValue === '' || tempValue == 0) {
													setTempValues(prev => {
														const updatedValues = { ...prev }
														delete updatedValues[item.product?.id || item.id] // Удаляем временное значение
														return updatedValues
													})
												} else {
													// Применяем изменения, если значение корректное
													handleQuantityChange(
														item.product?.id || item.id,
														tempValue
													)
												}
											}}
											className='w-20'
										/>
									</TableCell>
									<TableCell className='text-right'>
										{new Intl.NumberFormat('ru', {
											style: 'currency',
											currency: 'RUB',
											minimumFractionDigits: 0,
										}).format(item.cost)}
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				</ScrollArea>
			</div>
			{/* Mobile view */}
			<div className='md:hidden space-y-4'>
				{basket?.map(item => (
					<Card key={item.id}>
						<CardContent className='p-4'>
							<div className='flex items-center justify-between mb-2'>
								<Link
									href={`/product/${item.product?.id || item.id}`}
									className='hover:underline'
								>
									{item.product?.name || item.name}
								</Link>
								<Button
									variant='ghost'
									size='icon'
									onClick={() => handleDeleteProduct(item.id)}
								>
									<Trash2 className='h-4 w-4' />
								</Button>
							</div>
							<div className='flex items-center space-x-4'>
								<Link href={`/product/${item.product?.id || item.id}`}>
									<Image
										src={item.product?.img || item.img || '/no-image.png'}
										alt={item.product?.name || item.name}
										width={50}
										height={50}
										className='object-cover'
									/>
								</Link>
								<div className='flex-grow'>
									<p className='text-sm text-muted-foreground mb-1'>
										Артикул: {item.product?.article || item.article}
									</p>
									<div className='flex items-center justify-between'>
										<Input
											type='text'
											value={
												tempValues[item.product?.id || item.id] ?? item.count
											} // Используем временное значение или текущее количество
											onChange={e => {
												const newValue = e.target.value.trim() // Получаем новое значение
												setTempValues(prev => ({
													...prev,
													[item.product?.id || item.id]: newValue, // Сохраняем временное значение
												}))

												// Если значение не пустое, применяем изменения через секунду
												if (newValue !== '') {
													const id = item.product?.id || item.id
													if (quantityTimeoutsRef.current[id] != null) {
														clearTimeout(quantityTimeoutsRef.current[id])
													}
													quantityTimeoutsRef.current[id] = setTimeout(() => {
														delete quantityTimeoutsRef.current[id]
														handleQuantityChange(id, newValue)
													}, 1000)
												}
											}}
											onBlur={() => {
												const tempValue =
													tempValues[item.product?.id || item.id]

												// Если поле пустое, возвращаем предыдущее значение
												if (tempValue === '' || tempValue == 0) {
													setTempValues(prev => {
														const updatedValues = { ...prev }
														delete updatedValues[item.product?.id || item.id] // Удаляем временное значение
														return updatedValues
													})
												} else {
													// Применяем изменения, если значение корректное
													handleQuantityChange(
														item.product?.id || item.id,
														tempValue
													)
												}
											}}
											className='w-20'
										/>
										<p className='font-semibold'>
											{new Intl.NumberFormat('ru', {
												style: 'currency',
												currency: 'RUB',
												minimumFractionDigits: 0,
											}).format(item.cost)}
										</p>
									</div>
								</div>
							</div>
						</CardContent>
					</Card>
				))}
			</div>
			<div className='mt-5 flex flex-col sm:flex-row justify-between items-center gap-4'>
				<div className='text-xl font-bold'>
					Итого:
					{new Intl.NumberFormat('ru', {
						style: 'currency',
						currency: 'RUB',
						minimumFractionDigits: 0,
					}).format(parseInt(costBasket))}
					руб.
				</div>
				<div className='space-x-2'>
					<Button variant='outline' onClick={handleClearCart}>
						Очистить корзину
					</Button>
					<Button
						onClick={() => setIsModalOpen(true)}
						disabled={basket.length == 0}
					>
						Заказать
					</Button>
				</div>
			</div>

			<OrderModal
				isOpen={isModalOpen}
				onClose={() => setIsModalOpen(false)}
				onSubmit={handleOrderSubmit}
				total={costBasket}
			/>
		</div>
	)
}
