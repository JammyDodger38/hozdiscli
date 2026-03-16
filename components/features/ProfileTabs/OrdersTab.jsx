'use client'

import { OrderDetailsModal } from '@/components/modals/OrderDetailsModal/OrderDetails.Modal'
import { Button } from '@/components/ui/button'
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table'
import { fetchOneOrder } from '@/lib/orderApi'
import { useProductStore } from '@/store/ProductStore'
import { ArrowUpDown } from 'lucide-react'
import { useState } from 'react'

export function OrdersTab() {
	const { orders, setOrders } = useProductStore()
	const [sortField, setSortField] = useState('date')
	const [sortDirection, setSortDirection] = useState('desc')
	const [selectedOrder, setSelectedOrder] = useState(null)
	const [isLoading, setIsLoading] = useState(false)

	const sortOrders = field => {
		const newDirection =
			field === sortField && sortDirection === 'asc' ? 'desc' : 'asc'
		setSortField(field)
		setSortDirection(newDirection)

		const sortedOrders = [...orders].sort((a, b) => {
			if (a[field] < b[field]) return newDirection === 'asc' ? -1 : 1
			if (a[field] > b[field]) return newDirection === 'asc' ? 1 : -1
			return 0
		})

		setOrders(sortedOrders)
	}

	const handleOrderClick = async orderId => {
		setIsLoading(true)
		try {
			const orderDetails = await fetchOneOrder(orderId)

			setSelectedOrder(orderDetails)
		} catch (error) {
			console.error('Error fetching order details:', error)
			// Здесь можно добавить обработку ошибки, например, показать уведомление пользователю
		} finally {
			setIsLoading(false)
		}
	}

	return (
		<div className='p-4'>
			<h2 className='text-2xl font-bold mb-4'>Заказы</h2>
			<Table>
				<TableHeader>
					<TableRow>
						<TableHead>№</TableHead>
						<TableHead>Покупатель</TableHead>
						<TableHead>Доставка</TableHead>
						<TableHead>
							<Button
								variant='ghost'
								onClick={() => sortOrders('totalCost')}
								className='font-bold'
							>
								Цена
								<ArrowUpDown className='ml-2 h-4 w-4' />
							</Button>
						</TableHead>

						<TableHead>
							<Button
								variant='ghost'
								onClick={() => sortOrders('createdAt')}
								className='font-bold'
							>
								Дата
								<ArrowUpDown className='ml-2 h-4 w-4' />
							</Button>
						</TableHead>
					</TableRow>
				</TableHeader>
				<TableBody>
					{orders.map(order => (
						<TableRow key={order.id} onClick={() => handleOrderClick(order.id)}>
							<TableCell>{order.id}</TableCell>
							<TableCell>{order.name || order.user.name}</TableCell>
							<TableCell>
								{order.deliveryMethod === 'pickup' ? 'Самовывоз' : 'Доставка'}
							</TableCell>
							<TableCell>{order.totalCost} ₽</TableCell>
							<TableCell>
								{new Date(order.createdAt).toLocaleDateString('ru-RU')}
							</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
			{selectedOrder && (
				<OrderDetailsModal
					isOpen={!!selectedOrder}
					onClose={() => setSelectedOrder(null)}
					orderItems={selectedOrder}
					isLoading={isLoading}
				/>
			)}
		</div>
	)
}
