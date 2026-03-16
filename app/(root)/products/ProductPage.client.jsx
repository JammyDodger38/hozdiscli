'use client'

import { ProductsPageView } from '@/components/features/ProductPageView/ProductPageView'
import { useProductsController } from '@/hooks/useProductsController'
import { useSearchParams } from 'next/navigation'

export default function ProductsPageClient({
	initialProducts,
	totalCountProp,
	initialPage,
	initialLimit,
}) {
	const searchParams = useSearchParams()
	const query = searchParams.get('query') || ''

	const controller = useProductsController({
		initialProducts,
		initialTotalCount: totalCountProp,
		initialPage,
		initialLimit,
		fetchParams: { query },
		basePath: `/products`,
	})

	return (
		<ProductsPageView
			title={`Товары по запросу: ${query}`}
			controller={controller}
		/>
	)
}
