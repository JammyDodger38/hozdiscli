import { $authHost, $host } from './http'

export const handleResponse = async request => {
	try {
		const { data } = await request
		return data
	} catch (error) {
		// Логирование ошибки
		// console.error('API Error:', error)

		if (error.response) {
			// Обработка ошибки, если сервер ответил с ошибкой
			// console.error('Ошибка ответа:', error.response)
			if (error.response.status === 401) {
				// Дополнительная логика для ошибки 401, например, очистка токена
				localStorage.removeItem('accessToken')
				return Promise.reject('Не авторизован')
			}
			throw error.response.data
		} else if (error.request) {
			// Ошибка, если сервер не ответил
			throw new Error('No response from server.')
		} else {
			// Ошибка при формировании запроса
			throw new Error(error.message)
		}
	}
}

// Вспомогательные функции для выполнения запросов
export const get = (url, params = {}, isAuth = false) => {
	const instance = isAuth ? $authHost : $host
	return handleResponse(instance.get(url, { params, withCredentials: true }))
}

export const post = (url, body = {}, isAuth = true) => {
	const instance = isAuth ? $authHost : $host
	return handleResponse(instance.post(url, body, { withCredentials: true }))
}

export const put = (url, body = {}, isAuth = false) => {
	const instance = isAuth ? $authHost : $host
	return handleResponse(instance.put(url, body))
}

export const del = (url, params = {}, isAuth = false) => {
	const instance = isAuth ? $authHost : $host
	return handleResponse(instance.delete(url, { params }))
}
