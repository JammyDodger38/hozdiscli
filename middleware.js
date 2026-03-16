import { NextResponse } from 'next/server'
import { fetchSettings } from './lib/settApi'

const ALLOWED_IPS = new Set(['5.253.144.96'])

export async function middleware(request) {
	// Гарантированно пропускаем API маршруты
	if (request.nextUrl.pathname.startsWith('/api/')) {
		return NextResponse.next()
	}

	function getClientIp(request) {
		const ip = request.headers.get('x-real-ip')
		return ip ? ip.split(',')[0].trim() : null
	}

	const clientIp = getClientIp(request)

	if (ALLOWED_IPS.has(clientIp)) {
		return NextResponse.next()
	}
	// const appSettings = await fetchAppSettings()

	const refreshToken = request.cookies.get('refreshToken')?.value

	if (
		!refreshToken &&
		(request.nextUrl.pathname.startsWith('/profile') ||
			request.nextUrl.pathname.startsWith('/dashboard'))
	) {
		return NextResponse.redirect(new URL('/', request.url))
	}

	return NextResponse.next()
}

// Функция для получения настроек с сервера
async function fetchAppSettings() {
	try {
		const response = await fetchSettings()

		if (!response) {
			throw new Error('Failed to fetch app settings')
		}

		// Предполагаем, что response — это массив, и берём первый элемент
		const appSettings = Array.isArray(response) ? response[0] : response

		// Убедимся, что appSettings содержит поле value
		if (appSettings && typeof appSettings.value !== 'undefined') {
			return appSettings
		} else {
			throw new Error('Invalid app settings format')
		}
	} catch (error) {
		console.error('Error fetching app settings:', error)
		return { value: 1 } // По умолчанию не показывать заглушку
	}
}

// Указываем, на какие маршруты будет действовать middleware
export const config = {
	matcher: [
		/*
		 * Match all request paths except for the ones starting with:
		 * - api (API routes)
		 * - _next/static (static files)
		 * - _next/image (image optimization files)
		 * - favicon.ico (favicon file)
		 * - maintenance (maintenance page)
		 */
		'/((?!api|_next/static|_next/image|favicon.ico|maintenance).*)',
	],
}
