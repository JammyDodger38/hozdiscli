'use client'
import MainSlider from '@/components/shared/MainSlider/MainSlider'
import MainSliderSkeleton from '@/components/shared/MainSlider/MainSliderSkeleton'
import { fetchProducts } from '@/lib/productApi'
import { useProductStore } from '@/store/ProductStore'
import { useUserStore } from '@/store/UserStore'
import dynamic from 'next/dynamic'
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
const Pagination = dynamic(() =>
	import('@/components/shared/Pagination/Pagination')
)
const ProductList = dynamic(() =>
	import('@/components/features/ProductList/ProductList')
)

const HomePage = () => {
	const didRun = React.useRef(false)

	const { user } = useUserStore()
	const [productsOrders, setProductsOrders] = useState()
	const [productsViews, setProductsViews] = useState()
	const { selectedType, selectedSubType } = useProductStore() // Подключаемся к состоянию из Zustand
	const [isLoading, setIsLoading] = useState(true)

	const [message, setMessage] = useState('Идёт проверка reCAPTCHA...')

	const fetchData = async (limit, priority, setData) => {
		try {
			const data = await fetchProducts({ limit, priority })
			setData(data.rows)
		} catch (error) {
			toast.error(`Ошибка при загрузке данных:`, error)
		}
	}

	// Загрузка данных при монтировании компонента
	useEffect(() => {
		if (didRun.current) return
		didRun.current = true

		const loadData = async () => {
			setIsLoading(true)
			await Promise.all([
				fetchData(12, 1, setProductsOrders),
				fetchData(5, 4, setProductsViews),
			])
			setIsLoading(false)
		}

		loadData()
	}, [])

	if (isLoading) {
		return <MainSliderSkeleton /> // Индикатор загрузки
	}

	return (
		<>
			<div className=''>
				{!(selectedType.id || selectedSubType.id) && (
					<>
						<MainSlider mainSlider />
						<div className='mt-10'>
							<h2 className='text-2xl font-bold text-gray-800 mb-4'>
								Популярные товары
							</h2>
							<MainSlider size={3} dataRows={productsOrders} />
						</div>
						<div className='mt-10'>
							<h2 className='text-2xl font-bold text-gray-800 mb-4'>
								Просматриваемые товары
							</h2>
							<MainSlider size={3} dataRows={productsViews} />
						</div>
					</>
				)}
			</div>
		</>
	)
}

export default HomePage
