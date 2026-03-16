import { Button } from '@/components/ui/button'
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { createPrice } from '@/lib/productApi'
import { useState } from 'react'
import toast from 'react-hot-toast'

export function UploadPriceModal({ isOpen, onClose }) {
	const [file, setFile] = useState(null)
	const [isLoading, setIsLoading] = useState(false)

	const handleFileChange = e => {
		if (e.target.files && e.target.files[0]) {
			setFile(e.target.files[0])
		}
	}

	const handleSubmit = async e => {
		e.preventDefault()
		if (!file) return

		setIsLoading(true) // Начало загрузки
		onClose() // Закрытие модального окна

		const formData = new FormData()
		formData.append('excel', file)

		try {
			const loadingToastId = toast.loading('Прайс загружается...', {
				position: 'bottom-right',
			})
			await createPrice(formData)

			toast.success('Прайс успешно загружен!', {
				id: loadingToastId,
			})
		} catch (error) {
			toast.error('Ошибка при загрузке прайса', {
				position: 'bottom-right',
			})
		} finally {
			setIsLoading(false)
		}
	}

	return (
		<Dialog open={isOpen} onOpenChange={onClose}>
			<DialogContent className='sm:max-w-[425px]'>
				<DialogHeader>
					<DialogTitle>Загрузить прайс</DialogTitle>
				</DialogHeader>
				<form onSubmit={handleSubmit} className='space-y-4'>
					<div className='space-y-2'>
						<Label htmlFor='priceFile'>Выберите Excel файл</Label>
						<Input
							id='priceFile'
							type='file'
							accept='.xlsx, .xls'
							onChange={handleFileChange}
							required
						/>
					</div>
					<Button type='submit' disabled={!file || isLoading}>
						{isLoading ? 'Загрузка...' : 'Загрузить'}
					</Button>
				</form>
			</DialogContent>
		</Dialog>
	)
}
