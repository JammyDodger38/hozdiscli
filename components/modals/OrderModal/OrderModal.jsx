import { Button } from '@/components/ui/button'
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Textarea } from '@/components/ui/textarea'
import { useProductStore } from '@/store/ProductStore'
import { useUserStore } from '@/store/UserStore'
import Link from 'next/link'
import { useState } from 'react'

export function OrderModal({ isOpen, onClose, onSubmit, total }) {
	const { user, isAuth } = useUserStore()
	const { basket, setBasket } = useProductStore()

	const [formData, setFormData] = useState({
		userId: isAuth ? user?.id : null,
		content: basket,
		name: '',
		email: '',
		phone: '',
		address: '',
		deliveryMethod: 'pickup',
	})

	const [agree, setAgree] = useState(false)
	const [errors, setErrors] = useState({ phone: '', email: '' })

	const phoneRegex =
		/^(?:\+7|8)\s?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}$/
	const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

	const validateFields = (name, value) => {
		switch (name) {
			case 'phone':
				setErrors(prev => ({
					...prev,
					phone: phoneRegex.test(value)
						? ''
						: 'Введите корректный номер телефона (+7 XXX XXX-XX-XX)',
				}))
				break
			case 'email':
				setErrors(prev => ({
					...prev,
					email: emailRegex.test(value)
						? ''
						: 'Введите корректный адрес электронной почты',
				}))
				break
			default:
				break
		}
	}

	const handleChange = e => {
		const { name, value } = e.target
		setFormData(prev => ({ ...prev, [name]: value }))
		validateFields(name, value)
	}

	const handleRadioChange = value => {
		setFormData(prev => ({ ...prev, deliveryMethod: value }))
	}

	const handleSubmit = e => {
		e.preventDefault()
		if (!isFormValid) return
		const finalData = isAuth
			? { ...formData, userId: user.id }
			: { ...formData, content: basket }
		onSubmit(finalData)
		setBasket([])
	}

	const isPhoneValid = phoneRegex.test(formData.phone)
	const isEmailValid = isAuth || emailRegex.test(formData.email)
	const isFormValid = agree && isPhoneValid && isEmailValid

	return (
		<Dialog open={isOpen} onOpenChange={onClose}>
			<DialogContent className='sm:max-w-[425px]'>
				<DialogHeader>
					<DialogTitle>Оформление заказа</DialogTitle>
					<DialogDescription>
						Заполните форму для оформления заказа на сумму {total} руб.
					</DialogDescription>
				</DialogHeader>

				<form onSubmit={handleSubmit} noValidate>
					<div className='grid gap-4 py-4'>
						{/* Имя и Email */}
						{!isAuth && (
							<>
								<div className='grid grid-cols-4 items-center gap-4'>
									<Label htmlFor='name' className='text-right'>
										Имя
									</Label>
									<div className='col-span-3'>
										<Input
											id='name'
											name='name'
											value={formData.name}
											onChange={handleChange}
											required
										/>
									</div>
								</div>

								<div className='grid grid-cols-4 items-center gap-4'>
									<Label htmlFor='email' className='text-right'>
										Email
									</Label>
									<div className='col-span-3'>
										<Input
											id='email'
											name='email'
											type='email'
											value={formData.email}
											onChange={handleChange}
											required
										/>
										{errors.email && (
											<p className='text-xs text-red-500 mt-1'>
												{errors.email}
											</p>
										)}
									</div>
								</div>
							</>
						)}

						{/* Телефон */}
						<div className='grid grid-cols-4 items-center gap-4'>
							<Label htmlFor='phone' className='text-right'>
								Телефон
							</Label>
							<div className='col-span-3'>
								<Input
									id='phone'
									name='phone'
									type='tel'
									value={formData.phone}
									onChange={handleChange}
									required
									placeholder='+7 (999) 999-99-99'
								/>
								{errors.phone && (
									<p className='text-xs text-red-500 mt-1'>{errors.phone}</p>
								)}
							</div>
						</div>

						{/* Способ получения */}
						<div className='grid grid-cols-4 items-center gap-4'>
							<Label className='text-right'>Способ получения</Label>
							<RadioGroup
								className='col-span-3 flex flex-col gap-2'
								defaultValue={formData.deliveryMethod}
								onValueChange={handleRadioChange}
							>
								<div className='flex items-center space-x-2'>
									<RadioGroupItem value='pickup' id='pickup' />
									<Label htmlFor='pickup'>Самовывоз</Label>
								</div>
								<div className='flex items-center space-x-2'>
									<RadioGroupItem value='delivery' id='delivery' />
									<Label htmlFor='delivery'>Доставка</Label>
								</div>
							</RadioGroup>
						</div>

						{/* Адрес — только при доставке */}
						{formData.deliveryMethod === 'delivery' && (
							<div className='grid grid-cols-4 items-center gap-4'>
								<Label htmlFor='address' className='text-right'>
									Адрес
								</Label>
								<Textarea
									id='address'
									name='address'
									value={formData.address}
									onChange={handleChange}
									className='col-span-3 resize-none'
									required
								/>
							</div>
						)}

						{/* Согласие с политикой */}
						<div className='flex items-start gap-2 mt-2 text-sm'>
							<input
								type='checkbox'
								id='agree'
								checked={agree}
								onChange={e => setAgree(e.target.checked)}
								className='mt-1 accent-primary w-4 h-4 cursor-pointer'
								required
							/>
							<label htmlFor='agree' className='leading-snug'>
								Я соглашаюсь с{' '}
								<Link
									href='/privacy'
									className='text-primary hover:underline'
									target='_blank'
								>
									Политикой конфиденциальности
								</Link>
							</label>
						</div>
					</div>

					<DialogFooter>
						<Button
							type='submit'
							disabled={!isFormValid}
							className='w-full disabled:opacity-50 disabled:cursor-not-allowed'
						>
							Отправить заказ
						</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	)
}
