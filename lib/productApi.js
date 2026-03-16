import { del, get, post, put } from './api'

export const createTypes = type => post('/type', type, true)

export const deleteTypes = id => del(`/type/${id}`, {}, true)

export const fetchTypes = () => get('/type')

export const createSubTypes = subtype => post('/subType', subtype, true)

export const deleteSubTypes = id => del(`/subType/${id}`, {}, true)

export const fetchSubTypes = () => get('/subType')

export const createProducts = product => post('/product', product, true)

export const deleteProducts = (id, img) => del(`/product/${id}`, { img }, true)

export const fetchProducts = ({
	typeName = '',
	subTypeName = '',
	limit = 3,
	page = 1,
	priority = 0,
	filter = '',
	query = '',
}) =>
	get('/product', {
		typeName,
		subTypeName,
		page,
		limit,
		priority,
		filter,
		query,
	})

export const fetchOneProduct = id => get(`/product/${id}`)

export const searchProducts = ({
	query = '',
	limit = 9,
	page = 1,
	priority = 0,
	filter = '',
}) => get('/product/search', { query, limit, page, priority, filter })

export const editOneProduct = product => put('/product', product, true)

export const createPrice = price => post('/excel', price, true)
