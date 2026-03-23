import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useBasketStore = create(
	persist(
		set => ({
			basket: [],
			setBasket: basket => set({ basket }),
		}),
		{
			name: 'basket-store',
			partialize: state => ({
				basket: state.basket,
			}),
		}
	)
)

