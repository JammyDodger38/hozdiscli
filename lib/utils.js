import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
	return twMerge(clsx(inputs))
}

export function formatCurrencyRub(value) {
	const number = typeof value === 'number' ? value : Number(value) || 0
	return new Intl.NumberFormat('ru', {
		style: 'currency',
		currency: 'RUB',
		minimumFractionDigits: 0,
	}).format(number)
}

/** Безопасный parseInt: не возвращает NaN (подставляет defaultValue). Нужно для серверных компонентов Next.js. */
export function safeParseInt(value, defaultValue) {
	if (value === undefined || value === null || value === '') return defaultValue
	const n = Number(value)
	return Number.isFinite(n) ? Math.floor(n) : defaultValue
}

export const wrappingCost = (price, countProduct, priceDiscount = 0) => {
	if (price <= 0 || countProduct <= 0 || priceDiscount < 0) {
		throw new Error('Некорректные входные данные')
	}

	const wrapping = [
		{ price: 1000, percent: [25, 20, 15, 10, 5, 0] },
		{ price: 2000, percent: [20, 18, 16, 14, 10, 0] },
		{ price: 3000, percent: [10, 10, 10, 9, 8, 0] },
		{ price: 4000, percent: [9, 9, 9, 8, 7, 0] },
		{ price: 5000, percent: [7, 7, 7, 6, 5, 0] },
		{ price: 6000, percent: [6, 6, 6, 5, 4, 0] },
		{ price: 8000, percent: [5, 5, 5, 4, 3, 0] },
		{ price: 10000, percent: [4, 4, 4, 3, 2, 0] },
		{ price: 20000, percent: [3, 3, 3, 2, 1, 0] },
		{ price: 30000, percent: [2, 2, 2, 2, 1, 0] },
		{ price: 40000, percent: [1.5, 1.5, 1.5, 1.5, 1, 0] },
		{ price: 70000, percent: [1, 1, 1, 1, 1, 0] },
		{ overPrice: 80000, percent: [0, 0, 0, 0, 0, 0] },
	]

	// Найти подходящий диапазон
	const range = wrapping.find(
		item => price < item.price || (item.overPrice && price > item.overPrice)
	)

	// Если диапазон найден, рассчитать новую стоимость
	if (range) {
		const percent = range.percent[priceDiscount] || 0
		const newPrice = Math.round(price + (price * percent) / 100) * countProduct

		return newPrice
	}

	// Если диапазон не найден, вернуть исходную стоимость
	return new Intl.NumberFormat('ru', {
		style: 'currency',
		currency: 'RUB',
	}).format(price * countProduct)
}
