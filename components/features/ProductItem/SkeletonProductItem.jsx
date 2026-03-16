export default function SkeletonItem() {
	return (
		<div className='block bg-gray-200 animate-pulse rounded-lg shadow-md overflow-hidden'>
			<div className='h-48 bg-gray-300'></div>
			<div className='p-4'>
				<div className='h-4 bg-gray-300 rounded mb-2'></div>
				<div className='h-4 bg-gray-300 rounded w-3/4 mb-2'></div>
				<div className='h-6 bg-gray-300 rounded w-1/2'></div>
			</div>
		</div>
	)
}
