'use client'

import { check } from '@/lib/userApi'
import { useEffect, useState } from 'react'

const AuthCheck = ({ setUser, setIsAuth, setIsLoading }) => {
	const [error, setError] = useState(null)

	useEffect(() => {
		const authenticateUser = async () => {
			try {
				const data = await check()
				if (!data) {
					setError('Токен не найден или истек')
					return
				}
				setUser(data)
				setIsAuth(true)
			} catch (error) {
				// Логируем ошибку
				setError('Произошла ошибка при аутентификации')
				// Не вызываем Toast, если ошибка не критична
			} finally {
				setIsLoading(false)
			}
		}

		authenticateUser()
	}, [setUser, setIsAuth, setIsLoading])

	return null
}

export default AuthCheck
