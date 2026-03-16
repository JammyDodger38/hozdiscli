import { fetchProducts } from '@/lib/productApi'
import { cn } from '@/lib/utils'
import { useProductStore } from '@/store/ProductStore'
import { Search, X } from 'lucide-react'
import { usePathname, useRouter } from 'next/navigation'
import React from 'react'
import { useClickAway, useDebounce } from 'react-use'
import { SearchResults } from './SearchResults'

export default function SearchInput({ className }) {
	const { products, setProducts } = useProductStore()
	const [productSearch, setProductSearch] = React.useState('')
	const [filter, setFilter] = React.useState('')
	const [focused, setFocused] = React.useState(false)
	const [isLoading, setIsLoading] = React.useState(false)
	const [error, setError] = React.useState('')
	const [hasSearched, setHasSearched] = React.useState(false)
	const router = useRouter()
	const pathname = usePathname()
	const ref = React.useRef(null)
	const blurTimeoutRef = React.useRef(null)

	React.useEffect(() => {
		return () => {
			if (blurTimeoutRef.current) clearTimeout(blurTimeoutRef.current)
		}
	}, [])

	// Отслеживание смены страницы для очистки поиска
	React.useEffect(() => {
		setFilter('')
		setProductSearch([])
		setFocused(false)
		setError('')
		setHasSearched(false)
		// Снимаем фокус с инпута при смене страницы
		if (ref.current) {
			const input = ref.current.querySelector('input')
			if (input) {
				input.blur()
			}
		}
	}, [pathname])

	useClickAway(ref, () => {
		setFocused(false)
	})

	// Функция для очистки и валидации пользовательского ввода
	const sanitizeInput = input => {
		if (!input || typeof input !== 'string') return ''

		// Убираем потенциально опасные символы и теги
		return input
			.replace(/<[^>]*>/g, '') // Убираем HTML теги
			.replace(/[<>'"&]/g, '') // Убираем опасные символы
			.replace(/javascript:/gi, '') // Убираем javascript: протокол
			.replace(/on\w+\s*=/gi, '') // Убираем обработчики событий
			.substring(0, 100) // Ограничиваем длину
	}

	const loadProducts = async () => {
		try {
			setIsLoading(true)
			setError('')
			setHasSearched(true)

			const sanitizedFilter = sanitizeInput(filter)

			// Проверяем минимальную длину для поиска
			if (sanitizedFilter && sanitizedFilter.length < 2) {
				setProductSearch([])
				return
			}

			let data
			if (sanitizedFilter.trim()) {
				data = await fetchProducts({
					query: sanitizedFilter,
					limit: 5,
					page: 1,
				})
			} else {
				data = await fetchProducts({ limit: 5 })
			}

			// Проверяем структуру ответа
			if (data && Array.isArray(data.rows)) {
				setProductSearch(data.rows)
			} else if (data && Array.isArray(data)) {
				setProductSearch(data)
			} else {
				console.warn('Неожиданная структура ответа API:', data)
				setProductSearch([])
			}
		} catch (error) {
			console.error('Ошибка при загрузке продуктов:', error)
			setError('Не удалось загрузить результаты поиска')
			setProductSearch([])

			// Дополнительная обработка различных типов ошибок
			if (error.name === 'AbortError') {
				console.log('Запрос был отменен')
			} else if (error.message?.includes('Network')) {
				setError('Проблемы с сетевым подключением')
			} else if (error.status === 404) {
				setError('Сервис поиска недоступен')
			} else if (error.status >= 500) {
				setError('Ошибка сервера. Попробуйте позже')
			}
		} finally {
			setIsLoading(false)
		}
	}

	useDebounce(loadProducts, 300, [filter])

	const handleClickFound = async () => {
		const sanitizedFilter = sanitizeInput(filter)
		if (sanitizedFilter.trim()) {
			router.push(`/products?query=${encodeURIComponent(sanitizedFilter)}`)
			setFocused(false)
			// Снимаем фокус с инпута программно
			if (ref.current) {
				ref.current.querySelector('input').blur()
			}
		}
	}

	const handleFocus = async () => {
		setFocused(true)
		if (!filter.trim()) {
			setHasSearched(false)
			await loadProducts() // Загружаем продукты, если фильтр пустой
		}
	}

	const handleBlur = () => {
		if (blurTimeoutRef.current) clearTimeout(blurTimeoutRef.current)
		blurTimeoutRef.current = setTimeout(() => {
			blurTimeoutRef.current = null
			setFocused(false)
		}, 100)
	}

	const handleLinkClick = () => {
		setFocused(false) // Закрываем результаты поиска
	}

	const handleClear = () => {
		setFilter('') // Очищаем текст
		setProductSearch([]) // Очищаем результаты поиска
		setFocused(false) // Закрываем выпадающий список
		setError('') // Очищаем ошибки
		setHasSearched(false) // Сбрасываем флаг поиска
	}

	// Обработчик изменения инпута с валидацией
	const handleInputChange = e => {
		const sanitizedValue = sanitizeInput(e.target.value)
		setFilter(sanitizedValue)
		setError('') // Очищаем ошибку при новом вводе
		if (!sanitizedValue.trim()) {
			setHasSearched(false) // Сбрасываем флаг если инпут очищен
		}
	}

	// Определяем, нужно ли показать сообщение "не найдено"
	const showNotFound =
		hasSearched &&
		!isLoading &&
		!error &&
		productSearch.length === 0 &&
		filter.trim().length >= 2

	return (
		<>
			{focused && <div className='fixed inset-0 bg-black/50 z-40' />}
			<div
				ref={ref}
				className={cn(
					'flex rounded-2xl flex-1 justify-between relative h-11 z-40',
					className
				)}
			>
				<Search className='absolute top-1/2 left-3 h-5 translate-y-[-50%] text-gray-400' />
				<input
					className='rounded-2xl outline-none w-full bg-gray-100 pl-11'
					type='text'
					placeholder='Поиск...'
					onFocus={handleFocus}
					onBlur={handleBlur}
					value={filter}
					onChange={handleInputChange}
					onKeyDown={e => e.key === 'Enter' && handleClickFound()}
					maxLength={100}
				/>
				{filter && (
					<X
						className='absolute top-1/2 right-3 h-5 w-5 translate-y-[-50%] text-gray-400 cursor-pointer hover:text-gray-600 transition-colors'
						onClick={handleClear}
					/>
				)}
				{isLoading && (
					<div className='absolute top-full left-0 right-0 bg-white border rounded-lg mt-1 p-3 shadow-lg z-50'>
						<div className='text-center text-gray-500'>Загрузка...</div>
					</div>
				)}
				{error && (
					<div className='absolute top-full left-0 right-0 bg-white border rounded-lg mt-1 p-3 shadow-lg z-50'>
						<div className='text-center text-red-500 text-sm'>{error}</div>
					</div>
				)}
				{showNotFound && focused && (
					<div className='absolute top-full left-0 right-0 bg-white border rounded-lg mt-1 p-3 shadow-lg z-50'>
						<div className='text-center text-gray-500 text-sm'>
							Товары не найдены по запросу "{filter}"
						</div>
					</div>
				)}
				{productSearch.length > 0 && !isLoading && !error && (
					<SearchResults
						products={productSearch}
						focused={focused}
						handleLinkClick={handleLinkClick}
					/>
				)}
			</div>
		</>
	)
}
