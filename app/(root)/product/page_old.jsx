import Head from 'next/head'
import Link from 'next/link'

export default function page() {
	return (
		<div className='p-4'>
			<Head>
				<title>{device.name} - Хозтовары</title>
				<meta
					name='description'
					content={`Купить ${device.name} для строительства, ремонта и быта. Хозтовары, инструменты, оборудование. Красноярск.`}
				/>
				<meta
					name='keywords'
					content={`${device.name}, хозтовары, инструменты, оборудование, строительство, ремонт, красноярск`}
				/>
				<meta property='og:title' content={`${device.name} - Хозтовары`} />
				<meta
					property='og:description'
					content={`Купить ${device.name} для строительства, ремонта и быта.`}
				/>
				<meta property='og:type' content='website' />
				<meta
					property='og:url'
					content={`https://example.com/device/${device.id}`}
				/>
				<meta
					property='og:image'
					content={device.img || '/default-image.jpg'}
				/>
				<meta name='viewport' content='width=device-width, initial-scale=1' />
			</Head>
			{!isSmallScreen || !isScreenIphone ? (
				<button
					className='p-2 bg-gray-200 rounded-md shadow hover:bg-gray-300'
					onClick={() => history(-1)}
				>
					Назад
				</button>
			) : null}
			<nav className='text-sm text-gray-600 mt-4'>
				<Link to={`${SHOP_ROUTE}/${type.id}`} className='hover:text-blue-500'>
					{type.name}
				</Link>
				{subType && <span className='mx-2'>/</span>}
				{subType && (
					<Link
						to={`${SHOP_ROUTE}/${type.id}/${subType.id}`}
						className='hover:text-blue-500'
					>
						{subType.name}
					</Link>
				)}
				<span className='mx-2'>/</span>
				<span className='text-gray-800'>{device.name}</span>
			</nav>
			<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6'>
				<div className='flex justify-center'>
					{device.img && !device.img.includes('NONE') ? (
						<img
							src={
								device.img.includes('hozkomplekt')
									? `https://хозоптсклад.рф/images/${editImgUrl(device.img)}`
									: device.img
							}
							alt={device.name}
							className='w-48 h-48 object-contain rounded-md shadow'
						/>
					) : (
						<div className='flex items-center justify-center w-48 h-48 bg-gray-100 text-gray-600 border border-gray-300 rounded-md shadow'>
							Фото не загружено
						</div>
					)}
				</div>
				<div className='flex flex-col justify-center'>
					{checkRole() && (
						<button
							className='self-end text-blue-500 hover:underline mb-2'
							onClick={() => setEditVisible(true)}
						>
							Редактировать
						</button>
					)}
					<p className='text-lg font-bold'>{device.name}</p>
					<p>Артикул: {device.article}</p>
				</div>
				<div className='flex flex-col items-center justify-center p-4 border border-gray-300 rounded-md shadow'>
					<h3 className='text-lg font-bold mb-2'>{costProduct} руб.</h3>
					<input
						type='number'
						className='border border-gray-300 rounded-md p-2 w-full max-w-xs mb-2'
						min={0}
						max={100}
						value={countProduct}
						onChange={e => setCountProduct(e.target.value)}
						onBlur={handleCountProduct}
					/>
					<p
						className={`mb-4 ${
							device.availability ? 'text-green-500' : 'text-red-500'
						}`}
					>
						{device.availability ? 'Есть в наличии' : 'Нет в наличии'}
					</p>
					<button
						className='bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600'
						onClick={handleClickOutside}
					>
						Добавить в корзину
					</button>
				</div>
			</div>
			<div className='mt-8'>
				{device.info.length > 0 && (
					<h2 className='text-xl font-bold mb-4'>Характеристики</h2>
				)}
				<div className='space-y-2'>
					{device.info.map((info, index) => (
						<div
							key={info.id}
							className={`p-4 rounded-md ${
								index % 2 === 0 ? 'bg-gray-100' : 'bg-white'
							}`}
						>
							{info.title}: {info.description}
						</div>
					))}
				</div>
			</div>
			<EditProduct
				show={editVisible}
				onHide={() => setEditVisible(false)}
				device={device}
			/>
		</div>
	)
}
