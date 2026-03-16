'use client'

import { EditModal } from '@/components/modals/EditTabModal/EditModal'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { createBasket } from '@/lib/basketApi'
import { createBasketItem, updateBasketItem } from '@/lib/basketUtils'
import { editOneProduct } from '@/lib/productApi'
import { wrappingCost } from '@/lib/utils'
import { useProductStore } from '@/store/ProductStore'
import { useUserStore } from '@/store/UserStore'
import { Minus, Pencil, Plus } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { Breadcrumbs } from './breadcrumbs'

export default function ProductPageClient({ initialProduct }) {
	const [isEditOpen, setIsEditOpen] = useState(false)
	const { setBasket } = useProductStore()
	const { user, isAuth } = useUserStore()
	const [quantity, setQuantity] = useState(1)
	const [dataProduct, setDataProduct] = useState(initialProduct.product)

	const decreaseQuantity = () => setQuantity(prev => Math.max(1, prev - 1))
	const increaseQuantity = () => setQuantity(prev => prev + 1)

	const addToAuthBasket = async () => {
		try {
			const data = await createBasket({
				userId: user.id,
				productId: dataProduct.id,
				cost: Math.round(dataProduct.price * quantity),
				count: quantity,
			})

			// Обновление состояния корзины
			const updatedBasket = data.map(item => ({
				idRow: item.id,
				count: item.count,
				cost: item.cost,
				...item,
			}))
			setBasket(updatedBasket)
			toast.success('Товар добавлен в корзину')
		} catch (error) {
			console.error('Ошибка добавления в корзину:', error)
			toast.error('Ошибка добавления в корзину')
		}
	}

	const addToLocalBasket = () => {
		let basket = JSON.parse(localStorage.getItem('cartHDC') || '[]')
		let productInBasket = basket.find(item => item.id === dataProduct.id)

		if (productInBasket) {
			// Обновление количества и стоимости
			const updatedItem = updateBasketItem(
				productInBasket,
				productInBasket.count + quantity, // Новое количество
				user.opt // Пользовательские опции (если нужны)
			)

			// Заменяем старый элемент обновленным
			const productIndex = basket.findIndex(item => item.id === dataProduct.id)
			basket[productIndex] = updatedItem
		} else {
			// Добавление нового товара
			basket.push(createBasketItem(dataProduct, user.opt, quantity))
		}

		localStorage.setItem('cartHDC', JSON.stringify(basket))
		setBasket(basket) // Обновляем состояние корзины в store
		toast.success('Товар добавлен в корзину')
	}

	const handleAddToCart = async () => {
		if (!dataProduct.availability) {
			toast.error('Товар недоступен для заказа')
			return
		}

		if (isAuth) {
			await addToAuthBasket()
		} else {
			addToLocalBasket()
		}
	}

	const editImgUrl = url => {
		return url.substring(url.lastIndexOf('/') + 1)
	}

	const handleEditSubmit = async formData => {
		try {
			const updated = await editOneProduct({
				article: dataProduct.article,
				name: formData.name,
				price: formData.price,
				description: formData.description,
			})
			setDataProduct(updated)
			toast.success('Товар успешно обновлён')
		} catch (err) {
			console.error(err)
			toast.error('Ошибка при обновлении товара')
		}
	}

	const editFields = [
		{
			name: 'name',
			label: 'Название товара',
			type: 'text',
			defaultValue: dataProduct.name,
			required: true,
		},
		{
			name: 'price',
			label: 'Цена',
			type: 'number',
			defaultValue: dataProduct.price,
			required: true,
		},
		{
			name: 'description',
			label: 'Описание',
			type: 'editor',
			defaultValue: dataProduct.description || '',
			required: false,
		},
	]

	const isEmptyDescription = html => {
		if (!html) return true
		const stripped = html
			.replace(/<[^>]*>/g, '') // удаляем все теги
			.replace(/\s+/g, '') // удаляем пробелы и переносы
		return stripped.length === 0
	}

	return (
		<div className='container mx-auto px-4 py-8'>
			<Breadcrumbs
				category={initialProduct.type.name}
				subcategory={initialProduct.subType ? initialProduct.subType.name : ''}
				productName={dataProduct.name}
			/>
			{isAuth && (user?.role == 'ADMIN' || user?.role == 'CREATOR') && (
				<div className='mt-4 flex justify-end'>
					<Button
						variant='outline'
						size='icon'
						onClick={() => setIsEditOpen(true)}
					>
						<Pencil className='h-4 w-4' />
					</Button>
				</div>
			)}

			<div className='mt-8 grid md:grid-cols-2 gap-8'>
				<div className='relative aspect-square w-full lg:h-2/3'>
					{dataProduct.img &&
					!dataProduct.img.includes('NONE') &&
					!dataProduct.img.includes('hozkomplekt') ? (
						<Image
							src={dataProduct.img}
							alt={dataProduct.name}
							fill
							sizes='(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'
							className='object-contain'
						/>
					) : (
						<div className='flex items-center justify-center w-full h-full bg-gray-100 text-gray-600 border border-gray-300 rounded-md shadow'>
							Фото не загружено
						</div>
					)}
				</div>
				<div>
					<div>
						<h1 className='text-3xl font-bold'>{dataProduct.name}</h1>
						<p className='text-sm text-gray-500 mt-1'>
							Артикул: {dataProduct.article}
						</p>
						{initialProduct.description && (
							<ul className='mt-4 list-disc list-inside'>
								{initialProduct.description.map((item, index) => (
									<li key={index} className='text-gray-700'>
										{item}
									</li>
								))}
							</ul>
						)}
						<div className='mt-6 flex items-center justify-between'>
							<span className='text-2xl font-bold'>
								{dataProduct.price
									? new Intl.NumberFormat('ru', {
											style: 'currency',
											currency: 'RUB',
											minimumFractionDigits: 0,
									  }).format(wrappingCost(dataProduct.price, 1, user.opt))
									: 'Цена не указана'}{' '}
							</span>

							<Badge
								variant={dataProduct.availability ? 'default' : 'secondary'}
							>
								{dataProduct.availability ? 'В наличии' : 'Нет в наличии'}
							</Badge>
						</div>
					</div>
					<div className='mt-6'>
						{!isEmptyDescription(dataProduct.description) && (
							<div className='my-6'>
								<h2 className='text-lg font-semibold mb-2'>Описание</h2>
								<div
									className='prose prose-sm max-w-none text-gray-700'
									dangerouslySetInnerHTML={{ __html: dataProduct.description }}
								/>
							</div>
						)}
						<div className='flex items-center space-x-2 mb-4'>
							<Button
								variant='outline'
								size='icon'
								onClick={decreaseQuantity}
								disabled={quantity === 1}
							>
								<Minus className='h-4 w-4' />
							</Button>
							<Input
								type='number'
								min='1'
								value={quantity}
								onChange={e =>
									setQuantity(Math.max(1, parseInt(e.target.value) || 1))
								}
								className='w-20 text-center'
							/>
							<Button variant='outline' size='icon' onClick={increaseQuantity}>
								<Plus className='h-4 w-4' />
							</Button>
						</div>
						<Button
							onClick={handleAddToCart}
							className='w-full'
							disabled={!dataProduct.availability}
						>
							Добавить в корзину
						</Button>
					</div>
				</div>
			</div>
			<EditModal
				isOpen={isEditOpen}
				onClose={() => setIsEditOpen(false)}
				title='Редактировать товар'
				onSubmit={handleEditSubmit}
				fields={editFields}
			/>
		</div>
	)
}
