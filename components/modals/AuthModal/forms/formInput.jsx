'use client'

import { ClearButton } from '@/components/shared/ClearButton/ClearButton'
import { ErrorText } from '@/components/shared/ErrorText/ErrorText'
import { RequiredSymbol } from '@/components/shared/RequiredSymbol/RequiredSymbol'
import { Input } from '@/components/ui/input'
import { useFormContext } from 'react-hook-form'

export const FormInput = ({ className, name, label, required, ...props }) => {
	const {
		register,
		formState: { errors },
		watch,
		setValue,
	} = useFormContext()

	const value = watch(name)
	const errorText = errors[name]?.message

	const onClickClear = () => {
		setValue(name, '', { shouldValidate: true })
	}

	return (
		<div className={className}>
			{label && (
				<p className='font-medium mb-2'>
					{label} {required && <RequiredSymbol />}
				</p>
			)}

			<div className='relative'>
				<Input className='h-12 text-md' {...register(name)} {...props} />

				{value && <ClearButton onClick={onClickClear} />}
			</div>

			{errorText && <ErrorText text={errorText} className='mt-2' />}
		</div>
	)
}
