import { del, get, post, put } from './api'

export const createBasket = basketProduct =>
	post('/basket', basketProduct, true)

export const fetchBasket = userId => get('/basket', { userId }, true)

export const deleteBasketProduct = id => del('/basket/delOne', { id }, true)

export const deleteAllBasketProduct = userId =>
	del('api/basket/delAll', { userId }, true)

export const sendBasketProduct = cart => post('/email/sendCart', cart, true)

export const editBasketProduct = basketProduct =>
	put('/basket', basketProduct, true)
