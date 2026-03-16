'use client'

import { Input } from '@/components/ui/input'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table'
import { editRole, fetchUsers } from '@/lib/userApi'
import { useUserStore } from '@/store/UserStore'
import { useState } from 'react'
import toast from 'react-hot-toast'
import { UserOrdersModal } from '../../modals/UserOrdersModal'

export function UsersTab() {
	const { users, setUsers } = useUserStore()
	const [searchQuery, setSearchQuery] = useState('')
	const [selectedUser, setSelectedUser] = useState(null)

	const filteredUsers = Array.isArray(users.rows)
		? users.rows.filter(
				user =>
					user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
					user.email.toLowerCase().includes(searchQuery.toLowerCase())
		  )
		: []

	const handleUserClick = user => {
		setSelectedUser(user)
	}

	const handleRoleChange = async (userId, newRole) => {
		try {
			// Имитация запроса к API
			await editRole(userId, newRole)

			setUsers(await fetchUsers())

			toast.success(`Роль пользователя успешно изменена на ${newRole}`)
		} catch (error) {
			console.error('Ошибка при изменении роли:', error)
			toast.error('Не удалось изменить роль пользователя')
		}
	}

	return (
		<div className='p-4'>
			<h2 className='text-2xl font-bold mb-4'>Пользователи</h2>
			<div className='mb-4'>
				<Input
					type='text'
					placeholder='Поиск по имени или email'
					value={searchQuery}
					onChange={e => setSearchQuery(e.target.value)}
					className='max-w-sm'
				/>
			</div>
			<Table>
				<TableHeader>
					<TableRow>
						<TableHead>ID</TableHead>
						<TableHead>Имя</TableHead>
						<TableHead>Email</TableHead>
						<TableHead>Роль</TableHead>
						<TableHead>Дата регистрации</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{filteredUsers.map(user => (
						<TableRow
							key={user.id}
							className='cursor-pointer hover:bg-gray-100'
							onClick={() => handleUserClick(user)}
						>
							<TableCell>{user.id}</TableCell>
							<TableCell>{user.name}</TableCell>
							<TableCell>{user.email}</TableCell>
							<TableCell>
								{user.role === 'CREATOR' ? (
									'CREATOR'
								) : (
									<Select
										value={user.role}
										onValueChange={newRole =>
											handleRoleChange(user.id, newRole)
										}
									>
										<SelectTrigger className='w-[100px]'>
											<SelectValue placeholder='Выберите роль' />
										</SelectTrigger>
										<SelectContent>
											<SelectItem value='USER'>User</SelectItem>
											<SelectItem value='ADMIN'>Admin</SelectItem>
										</SelectContent>
									</Select>
								)}
							</TableCell>
							<TableCell>
								{new Date(user.createdAt).toLocaleDateString('ru-RU')}
							</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
			{filteredUsers.length === 0 && (
				<p className='text-center mt-4 text-gray-500'>
					Пользователи не найдены
				</p>
			)}
			{selectedUser && (
				<UserOrdersModal
					isOpen={!!selectedUser}
					onClose={() => setSelectedUser(null)}
					userId={selectedUser.id}
					userName={selectedUser.name}
				/>
			)}
		</div>
	)
}
