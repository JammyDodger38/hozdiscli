'use client'

import Footer from '@/components/layouts/Footer/Footer'
import Header from '@/components/layouts/Header/Header'
import { fetchBasket } from '@/lib/basketApi'
import { fetchSubTypes, fetchTypes } from '@/lib/productApi'
import { useBasketStore } from '@/store/BasketStore'
import { useCatalogStore } from '@/store/CatalogStore'
import { useUserStore } from '@/store/UserStore'
import { useEffect, useState } from 'react'
import { isMobile } from 'react-device-detect'
import { useMediaQuery } from 'react-responsive'

export default function HomeLayout({ children }) {
	const isMobileResponse = useMediaQuery({ query: '(max-width: 768px)' })
	const { user } = useUserStore()
	const { types, subTypes, setTypes, setSubTypes } = useCatalogStore()
	const { setBasket } = useBasketStore()
	const [isClient, setIsClient] = useState(false)

	useEffect(() => {
		let cancelled = false
		if (user.id) {
			fetchBasket(user.id)
				.then(response => {
					if (!cancelled) setBasket(Array.isArray(response) ? response : [])
				})
				.catch(error => {
					if (!cancelled) console.error('Ошибка при загрузке корзины:', error)
				})
		} else {
			const storedCart = JSON.parse(localStorage.getItem('cartHDC') || '[]')
			if (!cancelled && storedCart) setBasket(storedCart)
		}
		return () => {
			cancelled = true
		}
	}, [user, setBasket])

	useEffect(() => {
		if (types.length && subTypes.length) return
		let cancelled = false
		Promise.all([fetchTypes(), fetchSubTypes()]).then(
			([typesData, subTypesData]) => {
				if (!cancelled) {
					setTypes(typesData || [])
					setSubTypes(subTypesData || [])
				}
			}
		)
		return () => {
			cancelled = true
		}
	}, [types.length, subTypes.length, setTypes, setSubTypes])
	return (
		<main className='flex flex-col min-h-screen'>
			<Header />
			<div className='flex-grow container mx-auto px-4 py-8'>{children}</div>
			{isMobileResponse || isMobile ? <Footer /> : <Footer />}
		</main>
	)
}
