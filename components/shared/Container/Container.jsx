import { cn } from '@/lib/utils'

export const Container = ({ className, children }) => {
	return <div className={cn('mx-auto container', className)}>{children}</div>
}
