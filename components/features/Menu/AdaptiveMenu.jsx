'use client'

import { Button } from '@/components/ui/button'
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from '@/components/ui/popover'
import {
	Sheet,
	SheetContent,
	SheetTitle,
	SheetTrigger,
} from '@/components/ui/sheet'
import { useProductStore } from '@/store/ProductStore'
import { Camera, ChevronLeft, ChevronRight, Menu, X } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React, { useEffect, useRef, useState } from 'react'
import { VisuallyHidden } from './visually-hidden'

export default function AdaptiveMenu() {
	const {
		types,
		subTypes,
		selectedType,
		setSelectedType,
		selectedSubType,
		setSelectedSubType,
	} = useProductStore()

	const [isOpen, setIsOpen] = useState(false)
	const [activeCategory, setActiveCategory] = useState(null)
	const [showSubcategories, setShowSubcategories] = useState(false)
	const [isMobile, setIsMobile] = useState(false)
	const menuRef = useRef(null)
	const hoverTimeoutRef = useRef(null)
	const categoryScrollRef = useRef(null)
	const scrollPositionRef = useRef(0) // Для хранения позиции скролла
	const [imageError, setImageError] = useState(false)

	useEffect(() => {
		const checkMobile = () => {
			setIsMobile(window.innerWidth <= 768)
		}

		checkMobile()
		window.addEventListener('resize', checkMobile)

		return () => {
			window.removeEventListener('resize', checkMobile)
			if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current)
		}
	}, [])

	const handleCategoryClick = categoryId => {
		if (isMobile) {
			setActiveCategory(categoryId)
			setShowSubcategories(true)
		} else {
			setIsOpen(false)
		}
	}

	const handleBackClick = () => {
		setShowSubcategories(false)
		setActiveCategory(null)
	}

	const handleCategoryHover = categoryId => {
		if (isMobile) return

		if (hoverTimeoutRef.current) {
			clearTimeout(hoverTimeoutRef.current)
		}

		// Сохраняем текущую позицию скролла
		if (categoryScrollRef.current) {
			scrollPositionRef.current = categoryScrollRef.current.scrollTop
		}

		hoverTimeoutRef.current = setTimeout(() => {
			if (activeCategory !== categoryId) {
				setActiveCategory(categoryId)
			}
		}, 100)
	}

	// Восстанавливаем позицию скролла после обновления состояния
	useEffect(() => {
		if (categoryScrollRef.current) {
			categoryScrollRef.current.scrollTop = scrollPositionRef.current
		}
	}, [activeCategory])

	const CategoryList = React.memo(
		({ types, handleCategoryClick, handleCategoryHover }) => {
			return (
				<ul className='divide-y'>
					{types.map(category => (
						<li key={category.id} className='border-b last:border-b-0'>
							<button
								className='w-full p-4 text-left hover:bg-gray-100 flex justify-between items-center'
								onClick={() => handleCategoryClick(category.id)}
								onMouseEnter={() => handleCategoryHover(category.id)}
							>
								<div className='flex items-center'>
									{imageError ? (
										<Camera />
									) : (
										<Image
											src={`/typesIcon/${category.id}.svg` || <Camera />}
											alt={category.name}
											width={20}
											height={20}
											className='h-5 w-5 mr-3 text-gray-500'
											onError={() => setImageError(true)}
										/>
									)}
									<span className='text-sm'>{category.name}</span>
								</div>
								<ChevronRight className='h-4 w-4 text-gray-400' />
							</button>
						</li>
					))}
				</ul>
			)
		}
	)

	const SubCategoryList = React.memo(({ subTypes, activeCategory }) => {
		const filteredSubTypes = subTypes.filter(
			subType => subType.typeId === activeCategory
		)

		const category = types.find(type => type.id === activeCategory)

		return (
			<ul className='divide-y'>
				{filteredSubTypes.map((subcategory, index) => (
					<li key={index} className='border-b last:border-b-0'>
						<Link
							onClick={() => setIsOpen(false)}
							href={`/products/${category.transliteratedName}/${subcategory.transliteratedName}`}
							className='block p-4 hover:bg-gray-100'
						>
							{subcategory.name}
						</Link>
					</li>
				))}
			</ul>
		)
	})

	// const MenuContent = () => {
	// 	const categoryList = useMemo(
	// 		() => (
	// 			<div
	// 				className={`${isMobile ? 'w-full' : 'w-1/2'} h-full ${
	// 					isMobile && activeCategory !== null ? 'hidden' : 'block'
	// 				}`}
	// 				ref={categoryScrollRef}
	// 			>
	// 				<div className='sticky top-0 p-4 font-bold text-lg border-b bg-white z-10 flex justify-between items-center'>
	// 					<span>Категории</span>
	// 					<Button
	// 						variant='ghost'
	// 						size='icon'
	// 						onClick={() => setIsOpen(false)}
	// 					>
	// 						<X className='h-6 w-6' />
	// 						<span className='sr-only'>Закрыть меню</span>
	// 					</Button>
	// 				</div>
	// 				<div className='overflow-y-auto h-[calc(100% - 57px)]'>
	// 					<CategoryList
	// 						types={types}
	// 						handleCategoryClick={handleCategoryClick}
	// 						handleCategoryHover={handleCategoryHover}
	// 					/>
	// 				</div>
	// 			</div>
	// 		),
	// 		[types, isMobile, showSubcategories]
	// 	)

	// 	const subCategoryList = useMemo(
	// 		() => (
	// 			<div
	// 				className={`${
	// 					isMobile ? 'w-full fixed inset-0' : 'w-1/2'
	// 				} border-l bg-white overflow-y-auto ${isMobile ? 'z-50' : ''} ${
	// 					!isMobile && activeCategory === null ? 'hidden' : ''
	// 				}`}
	// 			>
	// 				<div className='sticky top-0 bg-white z-10'>
	// 					<div className='flex items-center justify-between p-4 font-bold text-lg border-b'>
	// 						<button className='flex items-center' onClick={handleBackClick}>
	// 							<ChevronLeft className='h-4 w-4 mr-2' />
	// 							Назад
	// 						</button>
	// 						{isMobile && (
	// 							<Button
	// 								variant='ghost'
	// 								size='icon'
	// 								onClick={() => setIsOpen(false)}
	// 							>
	// 								<X className='h-6 w-6' />
	// 								<span className='sr-only'>Закрыть меню</span>
	// 							</Button>
	// 						)}
	// 					</div>
	// 					<div className='p-4 font-bold text-lg border-b flex items-center'>
	// 						{(() => {
	// 							const category = types.find(c => c.id === activeCategory)
	// 							if (category) {
	// 								return (
	// 									<>
	// 										<Image
	// 											src={`/typesIcon/${category.id}.svg`}
	// 											alt={category.name}
	// 											width={20}
	// 											height={20}
	// 											className='h-5 w-5 mr-3 text-gray-500'
	// 										/>
	// 										{category.name}
	// 									</>
	// 								)
	// 							}
	// 							return null
	// 						})()}
	// 					</div>
	// 				</div>

	// 				<div className='overflow-auto h-[calc(100% - 57px)]'>
	// 					<SubCategoryList
	// 						subTypes={subTypes}
	// 						activeCategory={activeCategory}
	// 					/>
	// 				</div>
	// 			</div>
	// 		),
	// 		[types, subTypes, activeCategory, isMobile]
	// 	)

	// 	return (
	// 		<div
	// 			className='flex h-screen relative overflow-hidden max-h-[80vh]'
	// 			onMouseLeave={() => !isMobile && setActiveCategory(null)}
	// 			ref={menuRef}
	// 		>
	// 			{categoryList}
	// 			{subCategoryList}
	// 		</div>
	// 	)
	// }

	const MenuContent = () => (
		<div
			className='flex h-full relative overflow-hidden md:max-h-[80vh]'
			onMouseLeave={() => !isMobile && setActiveCategory(null)}
			ref={menuRef}
		>
			<div
				className={`${isMobile ? 'w-full' : 'w-1/2'} h-full ${
					isMobile && activeCategory !== null ? 'hidden' : 'block'
				}`}
			>
				<div className='sticky top-0 p-4 font-bold text-lg border-b bg-white z-10 flex justify-between items-center'>
					<span>Категории</span>
					<Button variant='ghost' size='icon' onClick={() => setIsOpen(false)}>
						<X className='h-6 w-6' />
						<span className='sr-only'>Закрыть меню</span>
					</Button>
				</div>

				<div
					className='overflow-auto h-[calc(100%-73px)]'
					ref={categoryScrollRef}
				>
					<ul className='divide-y'>
						{types.map(category => {
							return (
								<li
									key={category.id}
									className={`${
										activeCategory === category.id ? 'bg-gray-100' : ''
									}`}
								>
									<Link
										className='w-full p-4 text-left hover:bg-gray-50 flex justify-between items-center'
										onClick={() => handleCategoryClick(category.id)}
										href={`/products/${category.transliteratedName}`}
										onMouseEnter={() => handleCategoryHover(category.id)}
									>
										<div className='flex items-center'>
											<Image
												src={`/typesIcon/${category.id}.svg`}
												alt={category.name}
												width={20}
												height={20}
												className='h-5 w-5 mr-3 text-gray-500'
											/>
											{category.name}
										</div>
										<ChevronRight className='h-4 w-4 text-gray-400' />
									</Link>
								</li>
							)
						})}
					</ul>
				</div>
			</div>
			{activeCategory !== null && (
				<div
					className={`${
						isMobile ? 'w-full fixed inset-0' : 'w-1/2'
					} border-l bg-white ${isMobile ? 'z-50' : ''}`}
				>
					<div className='sticky top-0 bg-white z-10'>
						<div className='flex items-center justify-between p-4 font-bold text-lg border-b'>
							<button className='flex items-center' onClick={handleBackClick}>
								<ChevronLeft className='h-4 w-4 mr-2' />
								Назад
							</button>
							{isMobile && (
								<Button
									variant='ghost'
									size='icon'
									onClick={() => setIsOpen(false)}
								>
									<X className='h-6 w-6' />
									<span className='sr-only'>Закрыть меню</span>
								</Button>
							)}
						</div>
						<div className='p-4 font-bold text-lg border-b flex items-center'>
							{(() => {
								const category = types.find(c => c.id === activeCategory)
								if (category) {
									return <>{category.name}</>
								}
								return null
							})()}
						</div>
					</div>
					<div className='overflow-auto h-[calc(100%-114px)]'>
						<SubCategoryList
							subTypes={subTypes}
							activeCategory={activeCategory}
						/>
					</div>
				</div>
			)}
		</div>
	)

	return isMobile ? (
		<Sheet open={isOpen} onOpenChange={setIsOpen}>
			<SheetTrigger asChild>
				<Button variant='outline' size='icon'>
					<Menu className='h-6 w-6' />
					<span className='sr-only'>Открыть меню</span>
				</Button>
			</SheetTrigger>
			<SheetContent side='left' className='p-0 w-full sm:max-w-md'>
				<SheetTitle>
					<VisuallyHidden>Меню категорий</VisuallyHidden>
				</SheetTitle>
				<MenuContent />
			</SheetContent>
		</Sheet>
	) : (
		<Popover open={isOpen} onOpenChange={setIsOpen}>
			<PopoverTrigger asChild>
				<Button variant='outline' size='icon'>
					<Menu className='h-6 w-6' />
					<span className='sr-only'>Открыть меню</span>
				</Button>
			</PopoverTrigger>
			<PopoverContent className='w-screen max-w-5xl p-0 border-t-0 rounded-t-none animate-in slide-in-from-top-1 h-[80vh]'>
				<MenuContent />
			</PopoverContent>
		</Popover>
	)
}
