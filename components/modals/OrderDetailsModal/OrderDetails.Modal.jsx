import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog'
import { Spinner } from '@/components/ui/spinner'
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from '@/components/ui/table'

export function OrderDetailsModal({
	isOpen,
	onClose,
	orderId,
	orderItems,
	isLoading,
}) {
	return (
		<Dialog open={isOpen} onOpenChange={onClose}>
			<DialogContent className='sm:max-w-[700px]' style={{ zIndex: 100 }}>
				<DialogHeader>
					<DialogTitle>Детали заказа №{orderItems?.id}</DialogTitle>
					<DialogDescription>
						Здесь вы можете посмотреть детали заказа №{orderItems?.id}
					</DialogDescription>
				</DialogHeader>
				{isLoading ? (
					<div className='flex justify-center items-center h-40'>
						<Spinner />
					</div>
				) : (
					<div className='space-y-4'>
						<div className='grid grid-cols-2 gap-4'>
							{orderItems.deliveryMethod === 'pickup' ? (
								<div>
									<h3 className='font-bold'>Способ получения:</h3>
									<p>Самовывоз</p>
								</div>
							) : (
								<div>
									<h3 className='font-bold'>Адрес доставки:</h3>
									<p>{orderItems.address}</p>
								</div>
							)}
							<div>
								<h3 className='font-bold'>Email:</h3>
								<p>{orderItems.email || orderItems.user.email}</p>
							</div>
						</div>
						<Table>
							<TableHeader>
								<TableRow>
									<TableHead>Название товара</TableHead>
									<TableHead>Артикул</TableHead>
									<TableHead className='text-right'>Количество</TableHead>
									<TableHead className='text-right'>Цена</TableHead>
									<TableHead className='text-right'>Сумма</TableHead>
								</TableRow>
							</TableHeader>
							<TableBody>
								{orderItems?.products.map(item => (
									<TableRow key={item.id}>
										<TableCell>{item.name}</TableCell>
										<TableCell>{item.article}</TableCell>
										<TableCell className='text-right'>
											{item.quantity}
										</TableCell>
										<TableCell className='text-right'>
											{new Intl.NumberFormat('ru', {
												style: 'currency',
												currency: 'RUB',
												minimumFractionDigits: 0,
											}).format(item.cost)}
										</TableCell>
										<TableCell className='text-right'>
											{new Intl.NumberFormat('ru', {
												style: 'currency',
												currency: 'RUB',
												minimumFractionDigits: 0,
											}).format(item.quantity * item.cost)}
										</TableCell>
									</TableRow>
								))}
							</TableBody>
						</Table>
						<div className='text-right font-bold mt-4'>
							Итого:{' '}
							{new Intl.NumberFormat('ru', {
								style: 'currency',
								currency: 'RUB',
								minimumFractionDigits: 0,
							}).format(
								Math.round(
									orderItems.products.reduce(
										(sum, item) => sum + item.quantity * item.cost,
										0
									)
								)
							)}
						</div>
					</div>
				)}
			</DialogContent>
		</Dialog>
	)
}
