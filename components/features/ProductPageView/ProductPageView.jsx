'use client'
import Pagination from '@/components/shared/Pagination/Pagination'
import UpLimitButton from '@/components/shared/UpLimit/UpLimit'
import { useSearchParams } from 'next/navigation'
import ProductList from '../ProductList/ProductList'

export function ProductsPageView({ title, controller }) {
	const {
		products,
		totalCount,
		limit,
		currentPage,
		isLoading,
		error,
		setCurrentPage,
		loadMore,
	} = controller

	const searchParams = useSearchParams()

	const ErrorDisplay = () => (
		<div className='text-center py-8'>
			<div className='text-red-600 text-lg mb-4'>{error}</div>
			{retryCount < maxRetries && (
				<button
					onClick={handleRetry}
					className='px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50'
					disabled={isLoading}
				>
					Попробовать снова ({retryCount + 1}/{maxRetries})
				</button>
			)}
			{retryCount >= maxRetries && (
				<button
					onClick={() => window.location.reload()}
					className='px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700'
				>
					Обновить страницу
				</button>
			)}
		</div>
	)

	// Компонент для отображения состояния загрузки
	const LoadingDisplay = () => (
		<div className='text-center py-8'>
			<div className='text-gray-600 text-lg'>Загрузка товаров...</div>
		</div>
	)

	// Компонент для отображения пустого состояния
	const EmptyDisplay = () => (
		<div className='text-center py-8'>
			<div className='text-gray-600 text-lg'>
				{searchParams.get('query')
					? `По запросу "${searchParams.get('query')}" товары не найдены`
					: 'Товары не найдены'}
			</div>
		</div>
	)

	return (
		<div>
			<h2 className='text-2xl font-bold mb-8'>{title}</h2>

			<div className='w-full md:w-full'>
				{error ? (
					<ErrorDisplay />
				) : isLoading && products.length === 0 ? (
					<LoadingDisplay />
				) : products.length === 0 ? (
					<EmptyDisplay />
				) : (
					<>
						<ProductList products={products} />
						{totalCount > limit && (
							<div className='mt-6'>
								<UpLimitButton onClick={loadMore} disabled={isLoading} />
							</div>
						)}
						{totalCount > limit && (
							<Pagination
								currentPage={currentPage}
								totalPages={Math.ceil(totalCount / limit)}
								onPageChange={setCurrentPage}
							/>
						)}
					</>
				)}
			</div>
		</div>
	)
}
