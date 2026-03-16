import { Button } from '@/components/ui/button'
import { useUserStore } from '@/store/UserStore'
import { CircleUser, User } from 'lucide-react'
import Link from 'next/link'

export const ProfileButton = ({ className, onClickSignIn }) => {
	const isAuth = useUserStore(state => state.isAuth)
	const user = useUserStore(state => state.user)

	return (
		<div className={className}>
			{!isAuth ? (
				<Button
					onClick={onClickSignIn}
					variant='outline'
					className='flex items-center gap-1'
				>
					<User size={16} />
					Войти
				</Button>
			) : (
				<Link href={user.role === 'USER' ? '/profile' : '/admin'}>
					<Button variant='secondary' className='flex items-center gap-2'>
						<CircleUser size={18} />
						{user.role === 'USER' ? 'Профиль' : 'Админка'}
					</Button>
				</Link>
			)}
		</div>
	)
}
