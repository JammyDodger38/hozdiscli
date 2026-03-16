'use client'
import AuthCheck from '@/components/features/AuthCheck/AuthCheck'
import RecaptchaLoader from '@/components/layouts/RecaptchaLoader'
import { useUserStore } from '@/store/UserStore'
import localFont from 'next/font/local'
import Head from 'next/head'
import { useState } from 'react'
import { Toaster } from 'react-hot-toast'
import './globals.css'

const openSans = localFont({
	src: './fonts/OpenSans-Regular.ttf', // Путь до файла шрифта
	variable: '--font-open-sans', // CSS-переменная для использования
	weight: '400 700', // Доступные веса шрифта Regular и Bold
})

// Подключаем шрифт Open Sans Bold
const openSansBold = localFont({
	src: './fonts/OpenSans-Bold.ttf', // Путь до Bold версии
	variable: '--font-open-sans-bold', // Переменная для Bold шрифта
	weight: '700', // Вес Bold
})

// Подключаем шрифт Open Sans Light
const openSansLight = localFont({
	src: './fonts/OpenSans-Light.ttf', // Путь до Light версии
	variable: '--font-open-sans-light', // Переменная для Light шрифта
	weight: '300', // Вес Light
})

export default function RootLayout({ children }) {
	const { setUser, setIsAuth } = useUserStore()
	const [loading, setLoading] = useState(true)
	return (
		<html lang='ru'>
			<Head>
				<title>
					Хоздисконт - интернет-каталог склада по Красноярскому краю
				</title>
				<meta
					name='description'
					content='На нашем складе хозяйственных товаров присутствуют более 50000 наименований разных категорий, практически всегда в наличии в Красноярске! Все позиции смотрите в нашем каталоге! Уникальность нашего склада заключается в том, что клиент может выбрать и приобрести любой товар по оптовой цене, дешевле на 30-100% чем в магазинах, при этом, не выходя из дома.'
				/>
				<meta
					name='keywords'
					content='хозтовары, инструменты, оборудование, строительство, ремонт, красноярск, хозоптсклад, хоздисконт, электроинструменты, сварочное, сад, огород, отдых, туризм, бассейн, бензогенератор, бетономешалка, ручной инструмент'
				/>
			</Head>
			<body
				className={`${openSans.variable} ${openSansBold.variable} ${openSansLight.variable} antialiased min-h-screen`}
			>
				<AuthCheck
					setUser={setUser}
					setIsAuth={setIsAuth}
					setIsLoading={setLoading}
				/>
				<RecaptchaLoader />
				{children}
				<Toaster />
			</body>
		</html>
	)
}
