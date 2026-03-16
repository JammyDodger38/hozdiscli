'use client'

import { ProductsPageView } from '@/components/features/ProductPageView/ProductPageView'
import { useProductsController } from '@/hooks/useProductsController'

export default function ProductsPageClient({
	initialProducts,
	totalCountProp,
	category,
	initialPage,
	initialLimit,
}) {
	const controller = useProductsController({
		initialProducts,
		initialTotalCount: totalCountProp,
		initialPage,
		initialLimit,
		fetchParams: {
			typeName: category,
		},
		category,
		basePath: `/products/${category}`,
	})

	return (
		<ProductsPageView
			title={`Товары категории: ${controller.transliteratedType}`}
			controller={controller}
		/>
	)
}
