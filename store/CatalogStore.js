import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useCatalogStore = create(
	persist(
		set => ({
			types: [],
			subTypes: [],
			products: [],

			selectedType: null,
			selectedSubType: null,
			selectedProduct: null,

			searchString: '',

			currentPage: 1,
			tempPage: 1,
			totalCount: 0,
			limit: 36,

			setTypes: types => set({ types }),
			setSubTypes: subTypes => set({ subTypes }),
			setProducts: products => set({ products }),

			setSearchString: searchString => set({ searchString }),

			setSelectedType: type => set({ selectedType: type, currentPage: 1 }),
			setSelectedSubType: subType =>
				set({ selectedSubType: subType, currentPage: 1 }),
			setSelectedProduct: product =>
				set({ selectedProduct: product, currentPage: 1 }),

			setCurrentPage: currentPage => set({ currentPage }),
			setTempPage: tempPage => set({ tempPage }),
			setTotalCount: count => set({ totalCount: count }),
			setLimit: limit => set({ limit }),
		}),
		{
			name: 'catalog-store',
			partialize: state => ({
				types: state.types,
				subTypes: state.subTypes,
				searchString: state.searchString,
				selectedType: state.selectedType,
				selectedSubType: state.selectedSubType,
				currentPage: state.currentPage,
			}),
		}
	)
)

