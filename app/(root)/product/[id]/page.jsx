// app/products/[id]/page.js

import { fetchOneProduct } from '@/lib/productApi'
import ProductPageClient from './ProductPage.client'

export async function generateMetadata({ params }) {
	const resolvedParams = await Promise.resolve(params)
	const product = await fetchOneProduct(resolvedParams.id)

	return {
		title: product ? product.product.name : 'Товар не найден',
		description: product
			? product.product.info.join(', ')
			: 'Описание отсутствует',
	}
}

export default async function ProductPage({ params }) {
	// В App Router params уже является Promise, его нужно await
	const resolvedParams = await params
	const product = await fetchOneProduct(resolvedParams?.id)

	if (!product) {
		// Вы можете отдать 404 страницу или другую кастомную обработку
		notFound()
	}

	return <ProductPageClient initialProduct={product} />
}
