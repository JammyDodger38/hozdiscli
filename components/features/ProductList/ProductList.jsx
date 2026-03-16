import { useProductStore } from '@/store/ProductStore'
import { useEffect, useMemo, useState } from 'react'
import ProductItem from '../ProductItem/ProductItem'
import SkeletonItem from '../ProductItem/SkeletonProductItem'

export default function ProductList() {
	const { products, types } = useProductStore()
	const [isLoading, setIsLoading] = useState(true)

	useEffect(() => {
		if (products) {
			setIsLoading(false)
		}
	}, [products])

	const uniqueProducts = useMemo(() => {
		if (!products) return []
		const seen = new Set()
		return products.filter(product => {
			if (seen.has(product.id)) {
				return false
			}
			seen.add(product.id)
			return true
		})
	}, [products])

	return (
		<div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4'>
			{isLoading
				? [...Array(12)].map((_, index) => <SkeletonItem key={index} />)
				: uniqueProducts?.map((productItem, index) => (
						<ProductItem
							key={productItem.id}
							device={productItem}
							categories={types}
						/>
				  ))}
		</div>
	)
}
