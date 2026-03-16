import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight, MoreHorizontal } from 'lucide-react'

export default function Pagination({ onPageChange, currentPage, totalPages }) {
	const getPageNumbers = () => {
		const pageNumbers = []
		const maxVisiblePages = 5
		const halfVisiblePages = Math.floor(maxVisiblePages / 2)

		if (totalPages <= maxVisiblePages) {
			for (let i = 1; i <= totalPages; i++) {
				pageNumbers.push(i)
			}
		} else {
			if (currentPage <= halfVisiblePages + 1) {
				for (let i = 1; i <= maxVisiblePages - 1; i++) {
					pageNumbers.push(i)
				}
				pageNumbers.push('ellipsis')
				pageNumbers.push(totalPages)
			} else if (currentPage >= totalPages - halfVisiblePages) {
				pageNumbers.push(1)
				pageNumbers.push('ellipsis')
				for (let i = totalPages - maxVisiblePages + 2; i <= totalPages; i++) {
					pageNumbers.push(i)
				}
			} else {
				pageNumbers.push(1)
				pageNumbers.push('ellipsis')
				for (let i = currentPage - 1; i <= currentPage + 1; i++) {
					pageNumbers.push(i)
				}
				pageNumbers.push('ellipsis')
				pageNumbers.push(totalPages)
			}
		}

		return pageNumbers
	}

	return (
		<div className='flex items-center justify-center space-x-2 mt-4'>
			<Button
				variant='outline'
				size='icon'
				onClick={() => onPageChange(currentPage - 1)}
				disabled={currentPage === 1}
			>
				<ChevronLeft className='h-4 w-4' />
				<span className='sr-only'>Предыдущая страница</span>
			</Button>
			{getPageNumbers().map((page, index) =>
				page === 'ellipsis' ? (
					<Button
						key={`ellipsis-${index}`}
						variant='outline'
						size='icon'
						disabled
					>
						<MoreHorizontal className='h-4 w-4' />
						<span className='sr-only'>Больше страниц</span>
					</Button>
				) : (
					<Button
						key={page}
						variant={currentPage === page ? 'default' : 'outline'}
						onClick={() => typeof page === 'number' && onPageChange(page)}
					>
						{page}
					</Button>
				)
			)}
			<Button
				variant='outline'
				size='icon'
				onClick={() => onPageChange(currentPage + 1)}
				disabled={currentPage === totalPages}
			>
				<ChevronRight className='h-4 w-4' />
				<span className='sr-only'>Следующая страница</span>
			</Button>
		</div>
	)
}
