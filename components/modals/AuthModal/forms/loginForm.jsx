'use client'
import { Title } from '@/components/shared/Title/Title'
import { Button } from '@/components/ui/button'
import { login } from '@/lib/userApi'
import { useUserStore } from '@/store/UserStore'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import React from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { FormInput } from './formInput'
import { PasswordInput } from './passwordInput'
import { forgotPasswordSchema, formLoginSchema } from './schemas'

export const LoginForm = ({ onClose, onForgotPassword }) => {
	const router = useRouter()
	const { setUser, setIsAuth } = useUserStore()
	const [forgotPasswordStep, setForgotPasswordStep] = React.useState(null)

	const forgotPasswordForm = useForm({
		resolver: zodResolver(forgotPasswordSchema), // Создайте схему для валидации
		defaultValues: {
			email: '',
			code: '',
			newPassword: '',
		},
	})
	const form = useForm({
		resolver: zodResolver(formLoginSchema),
		defaultValues: {
			email: '',
			password: '',
		},
	})

	const onSubmit = async data => {
		try {
			// Попытка авторизации
			const res = await login(data.email, data.password)

			// Установка пользователя и статуса авторизации
			setUser(res)
			setIsAuth(true)

			// Успешный вход
			toast.success('Вы успешно вошли в аккаунт', { icon: '✅' })

			// Закрытие модального окна, если передано
			onClose?.()

			// Переход на главную страницу
			router.push('/')
		} catch (error) {
			toast.error('Не удалось войти в аккаунт', { icon: '❌' })
		}
	}

	const handleForgotPassword = async () => {
		setForgotPasswordStep(1) // Переход к шагу 1 (ввод email)
	}

	const handleSendCode = async data => {
		try {
			await sendCode({ email: data.email }) // Отправка кода на email
			toast.success('Код отправлен на ваш email', { icon: '✅' })
			setForgotPasswordStep(2) // Переход к шагу 2 (ввод кода и нового пароля)
		} catch (error) {
			toast.error('Не удалось отправить код', { icon: '❌' })
		}
	}

	const handleResetPassword = async data => {
		try {
			await resetPassword({
				email: data.email,
				code: data.code,
				newPassword: data.newPassword,
			})
			toast.success('Пароль успешно изменен', { icon: '✅' })
			setForgotPasswordStep(null) // Возврат к форме авторизации
		} catch (error) {
			toast.error('Не удалось изменить пароль', { icon: '❌' })
		}
	}

	return (
		<FormProvider {...form}>
			<form
				className='flex flex-col gap-5'
				onSubmit={form.handleSubmit(onSubmit)}
			>
				<div className='flex justify-between items-center'>
					<div className='mr-2'>
						<Title text='Вход в аккаунт' size='md' className='font-bold' />
						<p className='text-gray-400'>
							Введите свою почту, чтобы войти в свой аккаунт
						</p>
					</div>
					{/* <img
						src='/assets/images/phone-icon.png'
						alt='phone-icon'
						width={60}
						height={60}
					/> */}
				</div>

				<FormInput name='email' label='E-Mail' required />
				<PasswordInput name='password' label='Пароль' required />
				<button
					type='button'
					className='text-blue-500 underline text-sm'
					onClick={onForgotPassword}
				>
					Забыли пароль?
				</button>
				<Button
					disabled={form.formState.isSubmitting}
					className='h-12 text-base'
					type='submit'
				>
					Войти
				</Button>
			</form>
		</FormProvider>
	)
}
