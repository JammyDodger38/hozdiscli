'use client'

import { fetchProducts } from '@/lib/productApi'
import { useCatalogStore } from '@/store/CatalogStore'
import { useRouter, useSearchParams } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'
import toast from 'react-hot-toast'

export function useProductsController({
	initialProducts,
	initialTotalCount,
	initialPage,
	initialLimit,
	category,
	subcategory,
	fetchParams = {},
	basePath,
	debounceMs = 0,
}) {
	const {
		types,
		subTypes,
		products,
		setProducts,
		limit,
		setLimit,
		totalCount,
		setTotalCount,
		currentPage,
		setCurrentPage,
	} = useCatalogStore()

	const transliteratedType = types.filter(
		type => type.transliteratedName === category
	)[0]?.name
	const transliteratedSubType = subTypes.filter(
		subType => subType.transliteratedName === subcategory
	)[0]?.name

	const router = useRouter()
	const searchParams = useSearchParams()
	const debounceTimer = useRef()

	const [isLoading, setIsLoading] = useState(false)
	const [error, setError] = useState()
	const [hydrated, setHydrated] = useState(false)

	// ───────────────────────────────
	// Инициализация из SSR
	// ───────────────────────────────
	useEffect(() => {
		if (hydrated) return

		setProducts(initialProducts)
		setTotalCount(initialTotalCount)
		setCurrentPage(initialPage)
		setLimit(initialLimit)

		setHydrated(true)
	}, [
		hydrated,
		initialProducts,
		initialTotalCount,
		initialPage,
		initialLimit,
		setProducts,
		setTotalCount,
		setCurrentPage,
		setLimit,
	])

	// ───────────────────────────────
	// Основная загрузка
	// ───────────────────────────────
	const loadProducts = useCallback(
		async (page, limitOverride = limit) => {
			setIsLoading(true)
			setError(null)

			try {
				const data = await fetchProducts({
					...fetchParams,
					page,
					limit: limitOverride,
				})

				if (!data?.rows || typeof data.count !== 'number') {
					throw new Error('Неверный формат ответа')
				}

				setProducts(data.rows)
				setTotalCount(data.count)
			} catch (e) {
				console.error(e)
				setError('Ошибка загрузки товаров')
				toast.error('Ошибка загрузки товаров')
			} finally {
				setIsLoading(false)
			}
		},
		[fetchParams, limit, setProducts, setTotalCount]
	)

	// ───────────────────────────────
	// URL sync
	// ───────────────────────────────
	const updateUrl = useCallback(
		(page, limitValue) => {
			const params = new URLSearchParams(searchParams.toString())
			params.set('page', String(page))
			params.set('limit', String(limitValue))

			router.push(`${basePath}?${params.toString()}`, { scroll: false })
		},
		[router, searchParams, basePath]
	)

	// ───────────────────────────────
	// Реакция на page / limit
	// ───────────────────────────────
	useEffect(() => {
		if (!hydrated) return

		if (debounceMs > 0) {
			if (debounceTimer.current) clearTimeout(debounceTimer.current)

			debounceTimer.current = setTimeout(() => {
				loadProducts(currentPage, limit)
				updateUrl(currentPage, limit)
			}, debounceMs)

			return () => {
				if (debounceTimer.current) clearTimeout(debounceTimer.current)
			}
		}

		loadProducts(currentPage, limit)
		updateUrl(currentPage, limit)
	}, [currentPage, limit, hydrated])

	// ───────────────────────────────
	// Load more
	// ───────────────────────────────
	const loadMore = useCallback(async () => {
		if (isLoading) return

		const newLimit = Math.min(limit + 12, totalCount)
		if (newLimit === limit) return

		setLimit(newLimit)
	}, [isLoading, limit, totalCount, setLimit])

	return {
		products,
		totalCount,
		limit,
		currentPage,
		isLoading,
		error,
		transliteratedType,
		transliteratedSubType,
		setCurrentPage,
		loadMore,
		reload: () => loadProducts(currentPage, limit),
	}
}
