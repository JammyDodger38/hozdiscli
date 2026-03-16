'use client'

import { ProductsPageView } from '@/components/features/ProductPageView/ProductPageView'
import { useProductsController } from '@/hooks/useProductsController'

export default function ProductsPageClient({
	initialProducts,
	totalCountProp,
	category,
	subcategory,
	initialPage,
	initialLimit,
}) {
	const controller = useProductsController({
		initialProducts,
		initialTotalCount: totalCountProp,
		initialPage,
		initialLimit,
		fetchParams: {
			subTypeName: subcategory,
		},
		category,
		subcategory,
		basePath: `/products/${category}/${subcategory}`,
	})

	return (
		<ProductsPageView
			title={`Товары подкатегории: ${controller.transliteratedSubType}, категории: ${controller.transliteratedType}`}
			controller={controller}
		/>
	)
}
