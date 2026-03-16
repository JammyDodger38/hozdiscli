import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useProductStore = create(
	persist(
		set => ({
			types: [], // Массив типов
			subTypes: [], // Массив подтипов
			products: [], // Массив продуктов
			basket: [], // Массив корзины
			orders: [],
			selectedType: {}, // Выбранный тип
			selectedSubType: {}, // Выбранный подтип
			selectedProduct: {}, // Выбранный продукт
			searchString: '', // Строка поиска
			currentPage: 1, // Текущая страница
			tempPage: 1, // Временная страница
			totalCount: 0, // Общее количество продуктов
			limit: 36, // Лимит продуктов на страницу

			// Методы для изменения состояния
			setTypes: types => set({ types }), // Установка типов
			setSubTypes: subTypes => set({ subTypes }), // Установка подтипов
			setProducts: products => set({ products }), // Установка продуктов
			setBasket: basket => set({ basket }), // Установка корзины
			setOrders: orders => set({ orders }),

			setSearchString: searchString => set({ searchString }), // Установка строки поиска

			// Установка выбранного типа и сброс страницы на 1
			setSelectedType: type => set({ selectedType: type, page: 1 }),

			// Установка выбранного подтипа и сброс страницы на 1
			setSelectedSubType: subType =>
				set({ selectedSubType: subType, currentPage: 1 }),

			// Установка выбранного продукта и сброс страницы на 1
			setSelectedProduct: product =>
				set({ selectedProduct: product, currentPage: 1 }),

			setCurrentPage: currentPage => set({ currentPage }), // Установка текущей страницы
			setTempPage: tempPage => set({ tempPage }), // Установка временной страницы
			setTotalCount: count => set({ totalCount: count }), // Установка общего количества продуктов
			setLimit: limit => set({ limit }), // Установка лимита продуктов на страницу
		}),
		{
			name: 'product-store', // Имя хранилища в localStorage
			partialize: state => ({
				types: state.types,
				subTypes: state.subTypes,
				basket: state.basket,
				searchString: state.searchString,
				selectedType: state.selectedType,
				selectedSubType: state.selectedSubType,
				page: state.page,
			}), // Указываем, какие данные нужно сохранять
			onRehydrateStorage: () => state => {
				const storedData = JSON.parse(localStorage.getItem('product-store'))
				if (storedData) {
					const now = Date.now()
					const lastUpdated = storedData.state.lastUpdated || 0
					const oneDay = 24 * 60 * 60 * 1000 // 1 день в миллисекундах
					if (now - lastUpdated > oneDay) {
						localStorage.removeItem('product-store') // Удаляем устаревшие данные
						return null // Возвращаем начальное состояние
					}
				}
			},
			// Добавляем метку времени при каждом обновлении состояния
			merge: (persistedState, currentState) => ({
				...persistedState,
				...currentState,
				lastUpdated: Date.now(),
			}),
		}
	)
)
