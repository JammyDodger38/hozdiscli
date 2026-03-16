// app/products/[category]/page.js

import { fetchProducts } from '@/lib/productApi'
import { safeParseInt } from '@/lib/utils'
import ProductsPageClient from './ProductsPage.client'

// Генерация метаданных страницы
export async function generateMetadata({ params }) {
	const { category } = await Promise.resolve(params)
	return {
		title: `Товары категории: ${category || 'Все'}`,
		description: 'Просмотрите наш ассортимент товаров!',
	}
}

// Основной серверный компонент
export default async function ProductsPage({ params, searchParams }) {
	const { category } = await Promise.resolve(params)
	const sp = await Promise.resolve(searchParams)
	const page = safeParseInt(sp?.page, 1)
	const limit = safeParseInt(sp?.limit, 36)

	// Запрос на сервере для получения продуктов
	const data = await fetchProducts({
		typeName: category,
		limit,
		page,
	})

	return (
		<ProductsPageClient
			initialProducts={data.rows}
			totalCountProp={data.count}
			category={category}
			initialPage={page}
			initialLimit={limit}
		/>
	)
}
