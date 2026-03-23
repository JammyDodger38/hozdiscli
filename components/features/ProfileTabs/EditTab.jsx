import { EditModal } from '@/components/modals/EditTabModal/EditModal'
import { UploadPriceModal } from '@/components/modals/UploadPriceModal/UpLoadPrice'
import { Button } from '@/components/ui/button'
import {
	createProducts,
	createSubTypes,
	createTypes,
	deleteProducts,
	deleteSubTypes,
	deleteTypes,
	fetchSubTypes,
	fetchTypes,
} from '@/lib/productApi'
import { useCatalogStore } from '@/store/CatalogStore'
import { useState } from 'react'
import toast from 'react-hot-toast'

export function EditTab() {
	const { types, subTypes, setTypes, setSubTypes } = useCatalogStore()

	const [isUploadModalOpen, setIsUploadModalOpen] = useState(false)
	const [currentModal, setCurrentModal] = useState(null)
	const [selectedCategory, setSelectedCategory] = useState()

	const openModal = modalName => {
		setCurrentModal(modalName)
		setSelectedCategory(null)
	}

	const closeModal = () => {
		setCurrentModal(null)
		setSelectedCategory(null)
	}

	const handleSubmit = async data => {
		try {
			let response
			switch (currentModal) {
				case 'addCategory':
					response = await createTypes(data)
					break
				case 'deleteCategory':
					response = await deleteTypes(data.categoryId)
					break
				case 'addSubcategory':
					response = await createSubTypes(data)
					break
				case 'deleteSubcategory':
					response = await deleteSubTypes(data.subcategoryId)
					break
				case 'addProduct':
					response = await createProducts(data)
					break
				case 'deleteProduct':
					response = await deleteProducts(data.productId)
					break
				default:
					console.error('Unknown modal type')
					return
			}
			toast.success(`Успешно выполнено действие для ${currentModal}:`, response)
			closeModal()
			Promise.all([fetchTypes(), fetchSubTypes()]).then(
				([typesData, subTypesData]) => {
					setTypes(typesData)
					setSubTypes(subTypesData)
				}
			)
		} catch (error) {
			toast.error(`Ошибка при выполнении действия для ${currentModal}:`, error)
			// Здесь можно добавить отображение ошибки пользователю
		}
	}

	const handleProductSearch = async query => {
		// Имитация запроса к API для поиска товаров
		return new Promise(resolve => {
			setTimeout(() => {
				resolve([
					{ value: '1', label: 'Товар 1' },
					{ value: '2', label: 'Товар 2' },
					{ value: '3', label: 'Товар 3' },
				])
			}, 500)
		})
	}

	const getSubcategoriesForCategory = categoryId => {
		return subTypes
			.filter(sub => sub.typeId.toString() === categoryId)
			.map(sub => ({ value: sub.id.toString(), label: sub.name }))
	}

	const modalConfig = {
		addCategory: {
			title: 'Добавить категорию',
			fields: [{ name: 'name', label: 'Название категории', type: 'text' }],
		},
		deleteCategory: {
			title: 'Удалить категорию',
			fields: [
				{
					name: 'categoryId',
					label: 'Категория',
					type: 'select',
					options: types.map(type => ({
						value: type.id.toString(),
						label: type.name,
					})),
				},
			],
		},
		addSubcategory: {
			title: 'Добавить подкатегорию',
			fields: [
				{ name: 'name', label: 'Название подкатегории', type: 'text' },
				{
					name: 'categoryId',
					label: 'Родительская категория',
					type: 'select',
					options: types.map(type => ({
						value: type.id.toString(),
						label: type.name,
					})),
				},
			],
		},
		deleteSubcategory: {
			title: 'Удалить подкатегорию',
			fields: [
				{
					name: 'subcategoryId',
					label: 'Подкатегория',
					type: 'select',
					options: subTypes.map(sub => ({
						value: sub.id.toString(),
						label: sub.name,
					})),
				},
			],
		},
		addProduct: {
			title: 'Добавить товар',
			fields: [
				{ name: 'name', label: 'Название товара', type: 'text' },
				{ name: 'price', label: 'Цена', type: 'number' },
				{
					name: 'categoryId',
					label: 'Категория',
					type: 'select',
					options: types.map(type => ({
						value: type.id.toString(),
						label: type.name,
					})),
					onChange: value => setSelectedCategory(value),
				},

				{
					name: 'subcategoryId',
					label: 'Подкатегория',
					type: 'select',
					options: selectedCategory
						? getSubcategoriesForCategory(selectedCategory)
						: [],
					disabled: !selectedCategory,
				},
			],
		},
		deleteProduct: {
			title: 'Удалить товар',
			fields: [
				{
					name: 'productId',
					label: 'Товар',
					type: 'search',
				},
			],
		},
	}

	return (
		<div className='p-4'>
			<h2 className='text-2xl font-bold mb-4'>Редактирование</h2>
			<div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4'>
				<Button
					onClick={() => setIsUploadModalOpen(true)}
					className='w-full sm:col-span-2 lg:col-span-3'
				>
					Загрузить прайс
				</Button>
				<div className='grid grid-cols-1 sm:grid-cols-2 gap-4 sm:col-span-2 lg:col-span-3'>
					<Button
						variant='outline'
						onClick={() => openModal('addCategory')}
						className='w-full'
					>
						Добавить категорию
					</Button>
					<Button
						variant='outline'
						onClick={() => openModal('deleteCategory')}
						className='w-full'
					>
						Удалить категорию
					</Button>
				</div>
				<div className='grid grid-cols-1 sm:grid-cols-2 gap-4 sm:col-span-2 lg:col-span-3'>
					<Button
						variant='outline'
						onClick={() => openModal('addSubcategory')}
						className='w-full'
					>
						Добавить подкатегорию
					</Button>
					<Button
						variant='outline'
						onClick={() => openModal('deleteSubcategory')}
						className='w-full'
					>
						Удалить подкатегорию
					</Button>
				</div>
				<div className='grid grid-cols-1 sm:grid-cols-2 gap-4 sm:col-span-2 lg:col-span-3'>
					<Button
						variant='outline'
						onClick={() => openModal('addProduct')}
						className='w-full'
					>
						Добавить товар
					</Button>
					<Button
						variant='outline'
						onClick={() => openModal('deleteProduct')}
						className='w-full'
					>
						Удалить товар
					</Button>
				</div>
			</div>
			<UploadPriceModal
				isOpen={isUploadModalOpen}
				onClose={() => setIsUploadModalOpen(false)}
			/>
			{currentModal && (
				<EditModal
					isOpen={true}
					onClose={closeModal}
					title={modalConfig[currentModal].title}
					onSubmit={handleSubmit}
					fields={modalConfig[currentModal].fields}
					onSearch={
						currentModal === 'deleteProduct'
							? handleProductSearch
							: currentModal === 'addProduct'
							? query =>
									handleSubcategorySearch(
										query,
										modalConfig.addProduct.fields.find(
											f => f.name === 'categoryId'
										).value
									)
							: undefined
					}
					onFieldChange={(name, value) => {
						if (name === 'categoryId' && currentModal === 'addProduct') {
							setSelectedCategory(value)
						}
					}}
				/>
			)}
		</div>
	)
}
