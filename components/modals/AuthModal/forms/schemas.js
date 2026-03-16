import { z } from 'zod'

export const passwordSchema = z
	.string()
	.min(4, { message: 'Введите корректный пароль' })

export const formLoginSchema = z.object({
	email: z.string().email({ message: 'Введите корректную почту' }),
	password: passwordSchema,
})

export const forgotPasswordStep1Schema = z.object({
	email: z.string().email('Введите корректный email'),
})

export const forgotPasswordStep2Schema = z.object({
	code: z.string().min(4, 'Код должен содержать минимум 4 символа'),
	newPassword: z.string().min(6, 'Пароль должен содержать минимум 6 символов'),
})

export const formRegisterSchema = formLoginSchema
	.merge(
		z.object({
			fullName: z.string().min(2, { message: 'Введите имя и фамилию' }),
			confirmPassword: passwordSchema,
		})
	)
	.refine(data => data.password === data.confirmPassword, {
		message: 'Пароли не совпадают',
		path: ['confirmPassword'],
	})

export const forgotPasswordSchema = forgotPasswordStep1Schema.merge(
	forgotPasswordStep2Schema
)
