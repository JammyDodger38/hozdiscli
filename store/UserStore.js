import { create } from 'zustand'

export const useUserStore = create(set => ({
	isAuth: false, // Статус аутентификации
	user: {}, // Текущий пользователь
	users: [], // Список пользователей

	// Функции для изменения состояния
	setIsAuth: auth => set({ isAuth: auth }), // Устанавливаем статус аутентификации
	setUser: user => set({ user }), // Устанавливаем текущего пользователя
	setUsers: users => set({ users }), // Устанавливаем список пользователей

	// Getters в Zustand определять не нужно, так как доступ к состояниям напрямую
}))
