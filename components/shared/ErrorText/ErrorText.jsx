import { cn } from '@/lib/utils'

export const ErrorText = ({ text, className }) => {
	return <p className={cn('text-red-500 text-sm', className)}>{text}</p>
}
