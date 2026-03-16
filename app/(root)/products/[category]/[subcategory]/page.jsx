import { fetchProducts } from '@/lib/productApi'
import { safeParseInt } from '@/lib/utils'
import ProductsPageClient from './ProductsPage.client'

// Генерация метаданных страницы
export async function generateMetadata({ params }) {
	const resolvedParams = await Promise.resolve(params) // Явное ожидание params
	const subcategory = resolvedParams?.subcategory || 'Все'
	return {
		title: `Товары подкатегории: ${subcategory}`,
		description: 'Просмотрите наш ассортимент товаров!',
	}
}

// Основной серверный компонент
export default async function ProductsPage({ params, searchParams }) {
	try {
		const resolvedSearchParams = await Promise.resolve(searchParams)
		const resolvedParams = await Promise.resolve(params)

		const category = resolvedParams?.category
		const subcategory = resolvedParams?.subcategory
		const page = safeParseInt(resolvedSearchParams?.page, 1)
		const limit = safeParseInt(resolvedSearchParams?.limit, 36)

		if (!category || typeof category !== 'string') {
			throw new Error('Параметр category отсутствует или не является строкой.')
		}
		if (subcategory && typeof subcategory !== 'string') {
			throw new Error('Параметр subcategory не является строкой.')
		}

		// Запрос на сервере для получения продуктов
		const data = await fetchProducts({
			subTypeName: subcategory || '',
			limit: 36,
			page,
		})

		return (
			<ProductsPageClient
				initialProducts={data.rows}
				totalCountProp={data.count}
				category={category}
				subcategory={subcategory || ''}
				initialPage={page}
				initialLimit={limit}
			/>
		)
	} catch (error) {
		console.error('Ошибка при загрузке страницы:', error)
		// Рендерим сообщение об ошибке
		return <div>Ошибка при загрузке товаров. Попробуйте позже.</div>
	}
}
