import { Button } from '@/components/ui/button'

export default function UpLimitButton({ onClick }) {
	return (
		<Button onClick={onClick} className='w-full mt-4'>
			Показать больше
		</Button>
	)
}
