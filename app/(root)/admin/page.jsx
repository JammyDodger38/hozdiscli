"use client"
import AuthCheck from "@/components/features/AuthCheck/AuthCheck"
import { EditTab } from '@/components/features/ProfileTabs/EditTab'
import { OrdersTab } from '@/components/features/ProfileTabs/OrdersTab'
import { UsersTab } from '@/components/features/ProfileTabs/UsersTab'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { fetchOneOrder, fetchOrders } from '@/lib/orderApi'
import { fetchUsers } from '@/lib/userApi'
import { useOrdersStore } from '@/store/OrdersStore'
import { useUserStore } from '@/store/UserStore'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function page() {
	const { user, setUsers, setUser, setIsAuth, isAuth } = useUserStore()
	const { setOrders } = useOrdersStore()
	const [activeTab, setActiveTab] = useState('orders')
	const [loading, setLoading] = useState(true)
	const router = useRouter()

	const logOut = () => {
		setUser({})
		setIsAuth(false)
		localStorage.removeItem('accessToken')
		router.push('/')
	}

	const loadAdminData = async () => {
		try {
			const [usersResponse, ordersResponse] = await Promise.all([
				fetchUsers(),
				fetchOrders(),
			])
			setUsers(usersResponse)
			setOrders(ordersResponse)
		} catch (error) {
			console.error('Ошибка при загрузке данных администратора:', error)
		}
	}

	const loadUserData = async () => {
		try {
			const ordersResponse = await fetchOneOrder({ userId: user.id })
			setOrders(ordersResponse)
		} catch (error) {
			console.error('Ошибка при загрузке заказов пользователя:', error)
		}
	}

	useEffect(() => {
		if (user?.id) {
			if (user.role === 'ADMIN' || user.role === 'CREATOR') {
				loadAdminData()
			} else {
				loadUserData()
			}
		}
	}, [user.id])

	useEffect(() => {
		if (!isAuth) {
			logOut()
		}
	}, [])

	const TABS = [
		{ value: 'orders', label: 'Заказы', component: OrdersTab },
		{ value: 'users', label: 'Пользователи', component: UsersTab },
		{ value: 'edit', label: 'Редактирование', component: EditTab },
	]

	return (
		<div className='container mx-auto p-6'>
			<AuthCheck setUser={setUser} setIsAuth={setIsAuth} setIsLoading={setLoading} />
			<div className='flex justify-between items-start mb-6'>
				<div>
					<h1 className='text-3xl font-bold'>Админ панель</h1>
					<div className='mt-2 space-y-1'>
						<p className='text-gray-600'>Имя: {user.name}</p>
						<p className='text-gray-600'>Email: {user.email}</p>
						<p className='text-gray-600'>Роль: {user.role}</p>
					</div>
				</div>
				<div className='flex items-center space-x-4'>
					<Button variant='outline' onClick={() => {}}>
						Редактировать профиль
					</Button>
					<Button variant='destructive' onClick={logOut}>
						Выйти
					</Button>
				</div>
			</div>

			<Tabs value={activeTab} onValueChange={setActiveTab}>
				<TabsList>
					{TABS.map(tab => (
						<TabsTrigger key={tab.value} value={tab.value}>
							{tab.label}
						</TabsTrigger>
					))}
				</TabsList>
				{TABS.map(tab => (
					<TabsContent key={tab.value} value={tab.value}>
						<tab.component />
					</TabsContent>
				))}
			</Tabs>
		</div>
	)
}
