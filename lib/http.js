import { NEXT_PUBLIC_API_URL } from '@/utils/consts'
import axios from 'axios'

// Создаём экземпляр axios для обычных запросов
const $host = axios.create({
	baseURL: NEXT_PUBLIC_API_URL,
})

// Создаём экземпляр axios для авторизованных запросов
const $authHost = axios.create({
	baseURL: NEXT_PUBLIC_API_URL,
	withCredentials: true,
})

const authInterceptor = config => {
	const token = localStorage.getItem('accessToken')

	if (token) {
		config.headers.authorization = `Bearer ${token}`
	} else {
	}
	return config
}

// Применяем перехватчик к запросам с авторизацией
$authHost.interceptors.request.use(authInterceptor)

$authHost.interceptors.response.use(
	response => response,
	error => {
		// Если ошибка 401 (Unauthorized), то очищаем токен и перенаправляем пользователя
		if (error.response && error.response.status === 401) {
			localStorage.removeItem('accessToken') // Очистить токен

			return Promise.reject('Не авторизован')
		}

		return Promise.reject(error)
	}
)

export { $authHost, $host }
