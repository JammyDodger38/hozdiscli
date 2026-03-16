import { wrappingCost } from './utils'

export const createBasketItem = (product, userOpt, count = 1) => ({
	id: product.id,
	name: product.name,
	img: product.img,
	article: product.article,
	count: count,
	price: product.price,
	cost: wrappingCost(product.price, count, userOpt), // Используйте вашу функцию wrappingCost
})

export const updateBasketItem = (item, newCount, userOpt) => ({
	...item,
	count: newCount,
	cost: wrappingCost(item.price, newCount, userOpt),
})
