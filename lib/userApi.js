import { jwtDecode } from 'jwt-decode'
import { get, post, put } from './api'

export const registration = async registrationData => {
	const data = await post('/user/registration', registrationData)
	localStorage.setItem('accessToken', data.accessToken)
	return jwtDecode(data.accessToken)
}

let isRequestInProgress = false // Флаг, который будет отслеживать выполнение запроса

export const login = async (email, password) => {
	// Если запрос уже выполняется, выходим
	if (isRequestInProgress) return

	try {
		isRequestInProgress = true // Устанавливаем флаг, что запрос начался

		const { accessToken } = await post('/user/login', { email, password })

		localStorage.setItem('accessToken', accessToken)
		return jwtDecode(accessToken)
	} finally {
		isRequestInProgress = false // Сбрасываем флаг, запрос завершен
	}
}

export const check = async () => {
	const token = localStorage.getItem('accessToken')
	if (!token) {
		throw new Error('Токен не найден')
	}
	try {
		const data = await get('/user/check', {}, true) // Функция get с токеном
		if (!data.accessToken) {
			throw new Error('Токен не найден')
		}
		localStorage.setItem('accessToken', data.accessToken)
		return jwtDecode(data.accessToken) // Декодируем и возвращаем данные
	} catch (error) {
		// console.error('Ошибка при аутентификации:', error)
		throw error // Пробрасываем ошибку дальше
	}
}

export const fetchUsers = () => get('/user', {}, true)

export const editRole = (id, role) => put('/user/role', { id, role }, true)

export const resetCode = email => post('/email/sendCode', { email }, true)

export const resetPassword = (email, code, password) =>
	put('/user/password', { email, code, password }, true)

export const editOpt = (id, opt) => put('/user/opt', { id, opt }, true)
