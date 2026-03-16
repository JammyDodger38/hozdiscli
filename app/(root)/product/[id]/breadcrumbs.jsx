import { useProductStore } from '@/store/ProductStore'
import { ChevronRight } from 'lucide-react' // Или другой иконки
import Link from 'next/link' // Или другой библиотеки для роутинга

export function Breadcrumbs({ category, subcategory, productName }) {
	const { types, subTypes } = useProductStore()
	const transliteratedType = types.find(
		type => type.name === category
	)?.transliteratedName
	const transliteratedSubType = subTypes.find(
		subType => subType.name === subcategory
	)?.transliteratedName

	// Функция для сокращения текста
	const truncateText = (text, maxLength) => {
		if (text.length > maxLength) {
			return `${text.slice(0, maxLength)}...`
		}
		return text
	}

	return (
		<nav
			className='flex overflow-x-auto whitespace-nowrap'
			aria-label='Breadcrumb'
		>
			<ol className='inline-flex items-center space-x-1 md:space-x-3'>
				<li className='inline-flex items-center'>
					<Link href='/' className='text-sm text-gray-700 hover:text-blue-600'>
						Главная
					</Link>
				</li>
				<ChevronRight className='w-4 h-4 text-gray-400' />
				<li className='inline-flex items-center'>
					<Link
						href={`/products/${
							transliteratedType ? transliteratedType.toLowerCase() : ''
						}`}
						className='text-sm text-gray-700 hover:text-blue-600'
					>
						{truncateText(category || 'Неизвестная категория', 15)}
					</Link>
				</li>
				{subcategory && (
					<>
						<ChevronRight className='w-4 h-4 text-gray-400' />
						<li className='inline-flex items-center'>
							<Link
								href={`/products/${
									transliteratedType ? transliteratedType.toLowerCase() : ''
								}/${
									transliteratedSubType
										? transliteratedSubType.toLowerCase()
										: ''
								}`}
								className='text-sm text-gray-700 hover:text-blue-600'
							>
								{truncateText(subcategory || 'Неизвестная подкатегория', 15)}
							</Link>
						</li>
					</>
				)}
				<ChevronRight className='w-4 h-4 text-gray-400' />
				<li>
					<span className='text-sm text-gray-500'>
						{truncateText(productName, 20)}
					</span>
				</li>
			</ol>
		</nav>
	)
}
