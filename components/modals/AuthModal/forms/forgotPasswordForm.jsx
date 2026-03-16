import { Title } from '@/components/shared/Title/Title'
import { Button } from '@/components/ui/button'
import { resetCode, resetPassword } from '@/lib/userApi'
import { zodResolver } from '@hookform/resolvers/zod'
import React from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { FormInput } from './formInput'
import { PasswordInput } from './passwordInput'
import { forgotPasswordStep1Schema, forgotPasswordStep2Schema } from './schemas'

export const ForgotPasswordForm = ({ onClose, onBackToLogin }) => {
	const [step, setStep] = React.useState(1) // 1 - ввод email, 2 - ввод кода и пароля
	const [email, setEmail] = React.useState('')

	const schema =
		step === 1 ? forgotPasswordStep1Schema : forgotPasswordStep2Schema

	const forgotPasswordForm = useForm({
		resolver: zodResolver(schema),
		defaultValues: {
			email: '',
			code: '',
			newPassword: '',
		},
	})

	const handleSendCode = async data => {
		try {
			setEmail(data.email)
			const res = await resetCode(data.email)

			toast.success('Код отправлен на ваш email', { icon: '✅' })
			setStep(2)
		} catch (error) {
			console.log(error)

			toast.error(`Не удалось отправить код. ${error.error}`, {
				icon: '❌',
			})
		}
	}

	const handleResetPassword = async data => {
		try {
			await resetPassword(email, data.code, data.newPassword)
			toast.success('Пароль успешно изменен', { icon: '✅' })
			onBackToLogin() // Возврат к форме авторизации
		} catch (error) {
			toast.error(`Не удалось изменить пароль. ${error.error}`, { icon: '❌' })
		}
	}

	return (
		<FormProvider {...forgotPasswordForm}>
			<form
				className='flex flex-col gap-5'
				onSubmit={forgotPasswordForm.handleSubmit(
					step === 1 ? handleSendCode : handleResetPassword,
					errors => console.error('Validation errors:', errors)
				)}
			>
				{/* Шаг 1: Ввод email */}
				{step === 1 && (
					<>
						<Title
							text='Восстановление пароля'
							size='md'
							className='font-bold'
						/>
						<p className='text-gray-400'>
							Введите ваш email, чтобы получить код для сброса пароля
						</p>

						<FormInput
							name='email'
							label='E-Mail'
							required
							onChange={e => setEmail(e.target.value)}
						/>
					</>
				)}

				{/* Шаг 2: Ввод кода и нового пароля */}
				{step === 2 && (
					<>
						<Title
							text='Введите код и новый пароль'
							size='md'
							className='font-bold'
						/>
						<p className='text-gray-400'>
							Мы отправили код на ваш email. Введите его ниже.
						</p>
						<FormInput name='code' label='Код' required />
						<PasswordInput name='newPassword' label='Новый пароль' required />
					</>
				)}

				{/* Кнопка "Назад" */}
				{step === 2 && (
					<button
						type='button'
						className='text-blue-500 underline text-sm mb-2'
						onClick={() => setStep(1)}
					>
						Назад
					</button>
				)}

				<Button type='submit' className='h-12 text-base'>
					{step === 1 ? 'Отправить код' : 'Изменить пароль'}
				</Button>

				<button
					type='button'
					className='text-blue-500 underline text-sm mt-2'
					onClick={onBackToLogin}
				>
					Вернуться к авторизации
				</button>
			</form>
		</FormProvider>
	)
}
