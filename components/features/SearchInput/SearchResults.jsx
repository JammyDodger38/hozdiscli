import { cn } from '@/lib/utils'
import { Camera } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

export const SearchResults = ({ products, focused, handleLinkClick }) => {
	const editImgUrl = url => {
		return url.substring(url.lastIndexOf('/') + 1)
	}

	return (
		<div
			className={cn(
				'absolute w-full bg-white rounded-xl py-2 top-14 shadow-md transition-all duration-200 invisible opacity-0 z-30',
				focused && 'visible opacity-100 top-12'
			)}
		>
			{products.map(product => (
				<Link
					key={product.id}
					href={`/product/${product.id}`}
					onClick={handleLinkClick} // Закрываем результаты поиска
					className='flex items-center gap-3 w-full px-3 py-2 hover:bg-primary/10'
				>
					{product.img.includes('NONE') ||
					product.img.includes('hozkomplekt') ? (
						<Camera />
					) : (
						<Image
							src={product.img}
							alt={product.name}
							width={32}
							height={32}
							className='object-contain rounded-sm h-8 w-8'
						/>
					)}

					<span className='text-sm'>{product.name}</span>
				</Link>
			))}
		</div>
	)
}
