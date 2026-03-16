import { cn } from '@/lib/utils'
import { useProductStore } from '@/store/ProductStore'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React from 'react'
import { useMediaQuery } from 'react-responsive'
import { useClickAway } from 'react-use'

export default function MenuList({ active, setActive, className }) {
	const {
		types,
		subTypes,
		selectedType,
		setSelectedType,
		selectedSubType,
		setSelectedSubType,
	} = useProductStore()

	const router = useRouter()
	const [hoverType, setHoverType] = React.useState(null)
	const filteredSubTypes = subTypes.filter(
		subType => subType.typeId === hoverType
	)
	const ref = React.useRef(null)
	const isMobile = useMediaQuery({ query: '(max-width: 768px)' })

	useClickAway(ref, () => {
		setActive(false)
	})

	const handleCategoryClick = category => {
		setActive(false)

		setSelectedType(category)
		router.push(`/products/${category.transliteratedName}`)
	}

	const handleSubCategoryClick = subCategory => {
		setActive(false)

		setSelectedSubType(subCategory)
		const category = types.find(type => type.id === subCategory.typeId)
		router.push(
			`/products/${category.transliteratedName}/${subCategory.transliteratedName}`
		)
	}

	return (
		<>
			{active && <div className='fixed inset-0 bg-black/10 z-40' />}

			{isMobile ? (
				<div
					ref={ref}
					className={cn(
						'fixed inset-0 z-50 bg-white rounded-xl shadow-md overflow-auto transition-all duration-200',
						active
							? 'visible top-[100%]'
							: 'hidden invisible pointer-events-none'
					)}
				>
					asdasd
				</div>
			) : (
				<div
					ref={ref}
					className={cn(
						'absolute flex bg-white rounded-xl shadow-md overflow-auto transition-all duration-200',
						'max-w-[1180px] w-auto top-[65px] z-50 max-h-[70dvh]',
						active
							? 'opacity-100 visible top-[100%]'
							: 'hidden opacity-0 invisible pointer-events-none'
					)}
				>
					<div className='w-auto flex flex-col pt-2'>
						{types.map((type, index) => (
							<Link
								key={type.id}
								onClick={e => {
									e.preventDefault()
									handleCategoryClick(type)
								}}
								href={`#${type.name}`}
								className='flex items-center gap-2 w-full px-3 py-2 hover:bg-primary/10'
								onMouseEnter={() => setHoverType(type.id)}
							>
								{/* <img src={cat.img} alt={cat.name} className='rounded-sm h-8 w-8' /> */}
								<Image
									src={`/typesIcon/${type.id}.svg`}
									alt={type.name}
									width={20}
									height={20}
									style={{ width: '20px', height: '20px' }}
								/>
								<span className='text-sm'>{type.name}</span>
							</Link>
						))}
					</div>
					<div
						className={cn(
							'relative w-max min-w-[300px] max-w-[900px] flex flex-col pr-8 py-4 transition-opacity transition-visibility duration-200',
							filteredSubTypes.length === 0 ? 'hidden' : 'opacity-100 visible'
						)}
					>
						{filteredSubTypes.map(subType => (
							<Link
								key={subType.id}
								href={`#${subType.name}`}
								onClick={e => {
									e.preventDefault()
									handleSubCategoryClick(subType)
								}}
								className='block py-1 hover:bg-gray-200'
							>
								<span className='text-sm text-wrap'>{subType.name}</span>
							</Link>
						))}
					</div>
				</div>
			)}
		</>
	)
}
