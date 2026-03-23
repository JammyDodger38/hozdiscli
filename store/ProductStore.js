// ВНИМАНИЕ: этот стор оставлен только для обратной совместимости.
// Новый код должен использовать:
// - useCatalogStore из store/CatalogStore
// - useBasketStore из store/BasketStore
// - useOrdersStore из store/OrdersStore

import { useBasketStore } from './BasketStore'
import { useCatalogStore } from './CatalogStore'
import { useOrdersStore } from './OrdersStore'

export const useProductStore = () => {
	const catalog = useCatalogStore()
	const basket = useBasketStore()
	const orders = useOrdersStore()

	return {
		...catalog,
		...basket,
		...orders,
	}
}
