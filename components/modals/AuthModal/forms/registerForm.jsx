'use client'

import { Button } from '@/components/ui/button'
import { registration } from '@/lib/userApi'
import { zodResolver } from '@hookform/resolvers/zod'
import { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { FormInput } from './formInput'
import { PasswordInput } from './passwordInput'
import { formRegisterSchema } from './schemas'

export const RegisterForm = ({ onClose, onClickLogin }) => {
	const [isBusiness, setIsBusiness] = useState(false)
	const form = useForm({
		resolver: zodResolver(formRegisterSchema),
		defaultValues: {
			email: '',
			name: '',
			password: '',
			confirmPassword: '',
			companyName: '',
			inn: '',
		},
	})

	const onSubmit = async data => {
		try {
			const registrationData = {
				email: data.email,
				name: data.fullName,
				password: data.password,
				face: isBusiness ? 'LAWYER' : 'PHYSIC',
			}

			if (isBusiness) {
				registrationData.companyName = data.companyName
				registrationData.inn = data.inn
			}

			const res = await registration(registrationData)

			toast.error('Регистрация успешна 📝', {
				icon: '✅',
			})

			onClose?.()
		} catch (error) {
			return toast.error('Неверный E-Mail или пароль', {
				icon: '❌',
			})
		}
	}

	return (
		<FormProvider {...form}>
			<form
				className='flex flex-col gap-5'
				onSubmit={form.handleSubmit(onSubmit)}
			>
				<FormInput name='email' label='E-Mail' required />
				<FormInput name='fullName' label='Полное имя' required />
				<PasswordInput name='password' label='Пароль' required />
				<PasswordInput
					name='confirmPassword'
					label='Подтвердите пароль'
					required
				/>

				<div className='flex items-center gap-2'>
					<input
						type='checkbox'
						id='isBusiness'
						checked={isBusiness}
						onChange={() => setIsBusiness(prev => !prev)}
					/>
					<label htmlFor='isBusiness'>Юридическое лицо</label>
				</div>

				{isBusiness && (
					<>
						<FormInput name='companyName' label='Название компании' required />
						<FormInput name='inn' label='ИНН' required />
					</>
				)}

				<Button
					disabled={form.formState.isSubmitting}
					className='h-12 text-base'
					type='submit'
				>
					Зарегистрироваться
				</Button>
			</form>
		</FormProvider>
	)
}
