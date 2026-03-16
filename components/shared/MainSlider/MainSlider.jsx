import { Card, CardContent } from '@/components/ui/card'
import {
	Carousel,
	CarouselContent,
	CarouselItem,
	CarouselNext,
	CarouselPrevious,
} from '@/components/ui/carousel'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const mainSliderData = [
	{
		name: 'Баннер 1',
		mobile: '/phone-green.png',
		tablet: '/tablet-green.png',
		desktop: '/banner1.png',
	},
	{
		name: 'Баннер 2',
		mobile: '/phone-red.png',
		tablet: '/tablet-red.png',
		desktop: '/banner2.png',
	},
	{
		name: 'Баннер 3',
		mobile: '/phone-orange.png',
		tablet: '/tablet-orange.png',
		desktop: '/banner3.png',
	},
]

const MainSlider = React.memo(({ size = 1, dataRows = [], mainSlider }) => {
	const editImgUrl = url => {
		return url.substring(url.lastIndexOf('/') + 1)
	}

	const [screenSize, setScreenSize] = React.useState('desktop')

	let data = mainSlider ? mainSliderData : dataRows

	React.useEffect(() => {
		const handleResize = () => {
			if (window.innerWidth < 640) {
				setScreenSize('mobile')
			} else if (window.innerWidth < 1024) {
				setScreenSize('tablet')
			} else {
				setScreenSize('desktop')
			}
		}

		handleResize()
		window.addEventListener('resize', handleResize)

		return () => {
			window.removeEventListener('resize', handleResize)
		}
	}, [])

	const items = data.map((item, index) => (
		<CarouselItem
			key={item.id || index} // Используем item.id, если он есть
			className={
				size === 3
					? 'basis-1/2 md:basis-1/3 lg:basis-1/4'
					: size === 2
					? 'basis-1/2'
					: 'basis-full'
			}
		>
			<Link
				href={mainSlider ? '/' : `/product/${item.id}`}
				className={mainSlider ? 'cursor-default pointer-events-none' : ''}
			>
				<div className='p-1'>
					<Card
						className={
							mainSlider
								? 'h-[400px] sm:h-[500px] md:h-[400px] lg:h-[250px]'
								: 'h-[300px]'
						}
					>
						<CardContent className='h-full w-full relative flex items-center justify-center p-1'>
							{(() => {
								let imgSrc = null
								let objectFit = 'contain'

								if (mainSlider && item[screenSize]) {
									imgSrc = item[screenSize]
									objectFit = 'cover'
								} else if (
									item.img &&
									item.img !== 'NONE' &&
									!item.img.includes('hozkomplekt')
								) {
									imgSrc = item.img
									objectFit = 'contain'
								}

								return imgSrc ? (
									<Image
										src={imgSrc}
										alt={item.name || 'Главные хозтовары'}
										fill
										sizes='(max-width: 640px) 100vw, (max-width: 1024px) 80vw, 60vw'
										className={`object-${objectFit} w-full h-full`}
										priority={index < 3}
									/>
								) : (
									<span className='text-md font-semibold'>Изображения нет</span>
								)
							})()}
						</CardContent>
					</Card>
				</div>
			</Link>
		</CarouselItem>
	))

	return (
		<Carousel className='h-full mx-2 md:mx-8'>
			<CarouselContent className='w-full h-full -ml-2'>{items}</CarouselContent>
			<CarouselPrevious className='hidden md:inline-flex' />
			<CarouselNext className='hidden md:inline-flex' />
		</Carousel>
	)
})

MainSlider.displayName = 'MainSlider' // Добавляем displayName для React.memo

export default MainSlider
