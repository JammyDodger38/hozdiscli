import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog'
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table'
import { fetchOneOrder, fetchOrdersForOne } from '@/lib/orderApi'
import { useEffect, useRef, useState } from 'react'
import { OrderDetailsModal } from './OrderDetailsModal/OrderDetails.Modal'

export function UserOrdersModal({ isOpen, onClose, userId, userName }) {
	const [orders, setOrders] = useState([])
	const [selectedOrder, setSelectedOrder] = useState(null)
	const [isLoading, setIsLoading] = useState(false)
	const mountedRef = useRef(true)

	useEffect(() => {
		mountedRef.current = true
		return () => {
			mountedRef.current = false
		}
	}, [])

	const handleOrderClick = async orderId => {
		setIsLoading(true)
		try {
			const orderDetails = await fetchOneOrder(orderId)
			if (mountedRef.current) setSelectedOrder(orderDetails)
		} catch (error) {
			console.error('Error fetching order details:', error)
			// Здесь можно добавить обработку ошибки, например, показать уведомление пользователю
		} finally {
			if (mountedRef.current) setIsLoading(false)
		}
	}

	useEffect(() => {
		if (!isOpen || !userId) return
		let cancelled = false
		fetchOrdersForOne(userId).then(res => {
			if (!cancelled) setOrders(Array.isArray(res) ? res : [])
		})
		return () => {
			cancelled = true
		}
	}, [isOpen, userId])

	return (
		<>
			<Dialog open={isOpen} onOpenChange={onClose}>
				<DialogContent className='max-w-3xl'>
					<DialogHeader>
						<DialogTitle>Заказы пользователя {userName}</DialogTitle>
						<DialogDescription>
							Здесь вы можете посмотреть все заказы пользователя {userName}
						</DialogDescription>
					</DialogHeader>
					<Table>
						<TableHeader>
							<TableRow>
								<TableHead>№ заказа</TableHead>
								<TableHead>Цена</TableHead>
								<TableHead>Дата</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{orders.length ? (
								orders.map(order => (
									<TableRow
										key={order.id}
										onClick={() => handleOrderClick(order.id)}
									>
										<TableCell>{order.id}</TableCell>
										<TableCell>{order.totalCost} </TableCell>
										<TableCell>
											{new Date(order.createdAt).toLocaleDateString('ru-RU')}
										</TableCell>
									</TableRow>
								))
							) : (
								<TableRow>
									<TableCell colSpan={3} className='text-center'>
										У пользователя нет заказов
									</TableCell>
								</TableRow>
							)}
						</TableBody>
					</Table>
				</DialogContent>
			</Dialog>
			{selectedOrder && (
				<OrderDetailsModal
					isOpen={!!selectedOrder}
					onClose={() => setSelectedOrder(null)}
					orderItems={selectedOrder}
					isLoading={isLoading}
				/>
			)}
		</>
	)
}
