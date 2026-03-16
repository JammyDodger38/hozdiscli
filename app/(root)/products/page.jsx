import { fetchProducts } from '@/lib/productApi'
import { safeParseInt } from '@/lib/utils'
import ProductsPageClient from './ProductPage.client'

// export async function generateMetadata({ params }) {
// 	const { category } = await Promise.resolve(params)
// 	return {
// 		title: `Товары категории: ${category || 'Все'}`,
// 		description: 'Просмотрите наш ассортимент товаров!',
// 	}
// }

// Основной серверный компонент
export default async function ProductsPage({ searchParams }) {
	const resolved = await searchParams
	const query = resolved?.query || ''
	const page = resolved?.page || '1'
	const limit = resolved?.limit || '36'
	const parsedPage = safeParseInt(page, 1)
	const parsedLimit = safeParseInt(limit, 36)

	const data = await fetchProducts({
		query,
		page: parsedPage,
		limit: parsedLimit,
	})

	return (
		<ProductsPageClient
			initialProducts={data.rows}
			totalCountProp={data.count}
			initialPage={parsedPage}
			initialLimit={parsedLimit}
		/>
	)
}
