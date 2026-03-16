import { get, post } from './api'

export const fetchOrders = order => get('/order')

export const createOrder = data => post('/order', data)

export const fetchOneOrder = id => get(`/order/getOne/${id}`)

export const fetchOrdersForOne = id => get(`/order/allForOne/${id}`)
