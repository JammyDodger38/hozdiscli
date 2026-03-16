'use client'

import { Button } from '@/components/ui/button'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { DialogDescription, DialogTitle } from '@radix-ui/react-dialog'
import React from 'react'
import { ForgotPasswordForm } from './forms/forgotPasswordForm'
import { LoginForm } from './forms/loginForm'
import { RegisterForm } from './forms/registerForm'

export const AuthModal = ({ open, onClose }) => {
	const [formType, setFormType] = React.useState('login')

	const onSwitchType = () => {
		setType(type === 'login' ? 'register' : 'login')
	}

	const handleClose = () => {
		onClose()
		setFormType('login')
	}

	return (
		<Dialog open={open} onOpenChange={handleClose}>
			<DialogContent className='w-[450px] bg-white p-10'>
				<DialogTitle className=''></DialogTitle>
				<DialogDescription className='text-center mb-4'></DialogDescription>
				{formType === 'login' ? (
					<LoginForm
						onClose={handleClose}
						onForgotPassword={() => setFormType('forgotPassword')}
					/>
				) : formType === 'register' ? (
					<RegisterForm onClose={handleClose} />
				) : (
					<ForgotPasswordForm
						onClose={handleClose}
						onBackToLogin={() => setFormType('login')}
					/>
				)}

				<hr />
				<Button
					variant='outline'
					onClick={() =>
						setFormType(prev =>
							prev === 'login' || prev === 'forgotPassword'
								? 'register'
								: 'login'
						)
					}
					type='button'
					className='h-12'
				>
					{formType !== 'login' && formType !== 'forgotPassword'
						? 'Войти'
						: 'Регистрация'}
				</Button>
			</DialogContent>
		</Dialog>
	)
}
