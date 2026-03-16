import TiptapEditor from '@/components/shared/TiptapEditor'
import { Button } from '@/components/ui/button'
import {
	Command,
	CommandEmpty,
	CommandGroup,
	CommandInput,
	CommandItem,
	CommandList,
} from '@/components/ui/command'
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from '@/components/ui/popover'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'
import { Check, ChevronsUpDown } from 'lucide-react'
import { useEffect, useState } from 'react'

export function EditModal({
	isOpen,
	onClose,
	title,
	onSubmit,
	fields,
	onSearch,
	onFieldChange,
}) {
	const [formData, setFormData] = useState({})
	const [searchResults, setSearchResults] = useState([])
	const [isSearchOpen, setIsSearchOpen] = useState(false)

	useEffect(() => {
		if (!isOpen) {
			setFormData({})
			setSearchResults([])
		}
	}, [isOpen])

	const handleInputChange = (name, value) => {
		setFormData(prev => ({ ...prev, [name]: value }))
		if (onFieldChange) {
			onFieldChange(name, value)
		}
		const field = fields.find(f => f.name === name)
		if (field && field.onChange) {
			field.onChange(value)
		}
	}

	const handleSubmit = e => {
		e.preventDefault()
		onSubmit(formData)

		onClose()
	}

	const handleSearch = async query => {
		if (onSearch) {
			const results = await onSearch(query)
			setSearchResults(results)
		}
	}

	const shouldRenderField = field => {
		if (!field.dependsOn) return true
		return formData[field.dependsOn.field] === field.dependsOn.value
	}

	useEffect(() => {
		if (isOpen) {
			setFormData(
				fields.reduce((acc, f) => {
					acc[f.name] = f.defaultValue || ''
					return acc
				}, {})
			)
		} else {
			setFormData({})
			setSearchResults([])
		}
	}, [isOpen, fields])

	return (
		<Dialog open={isOpen} onOpenChange={onClose}>
			<DialogContent className='sm:max-w-[425px]'>
				<DialogHeader>
					<DialogTitle>{title}</DialogTitle>
					<DialogDescription>
						Заполните форму для выполнения действия.
					</DialogDescription>
				</DialogHeader>
				<form onSubmit={handleSubmit} className='space-y-4'>
					{fields.map(
						field =>
							shouldRenderField(field) && (
								<div key={field.name} className='space-y-2'>
									<Label htmlFor={field.name}>{field.label}</Label>
									{field.type === 'editor' ? (
										<TiptapEditor
											content={formData[field.name]}
											onChange={value => handleInputChange(field.name, value)}
											placeholder={field.placeholder || 'Введите описание...'}
										/>
									) : field.type === 'select' && field.options ? (
										<Select
											onValueChange={value =>
												handleInputChange(field.name, value)
											}
										>
											<SelectTrigger className='w-full'>
												<SelectValue placeholder='Выберите опцию' />
											</SelectTrigger>
											<SelectContent>
												{field.options.map((option, index) => (
													<SelectItem
														key={Date.now() + option.value}
														value={option.value}
													>
														{option.label}
													</SelectItem>
												))}
											</SelectContent>
										</Select>
									) : field.type === 'search' ? (
										<Popover open={isSearchOpen} onOpenChange={setIsSearchOpen}>
											<PopoverTrigger asChild>
												<Button
													variant='outline'
													role='combobox'
													aria-expanded={isSearchOpen}
													className='w-full justify-between'
												>
													{formData[field.name]
														? searchResults.find(
																item => item.value === formData[field.name]
														  )?.label
														: 'Выберите элемент...'}
													<ChevronsUpDown className='ml-2 h-4 w-4 shrink-0 opacity-50' />
												</Button>
											</PopoverTrigger>
											<PopoverContent className='w-full p-0'>
												<Command>
													<CommandInput
														placeholder='Поиск...'
														onValueChange={handleSearch}
													/>
													<CommandList>
														<CommandEmpty>Ничего не найдено.</CommandEmpty>
														<CommandGroup>
															{searchResults.map(item => (
																<CommandItem
																	key={item.value}
																	onSelect={() => {
																		handleInputChange(field.name, item.value)
																		setIsSearchOpen(false)
																	}}
																>
																	<Check
																		className={cn(
																			'mr-2 h-4 w-4',
																			formData[field.name] === item.value
																				? 'opacity-100'
																				: 'opacity-0'
																		)}
																	/>
																	{item.label}
																</CommandItem>
															))}
														</CommandGroup>
													</CommandList>
												</Command>
											</PopoverContent>
										</Popover>
									) : (
										<Input
											id={field.name}
											name={field.name}
											type={field.type}
											value={formData[field.name] || ''}
											onChange={e =>
												handleInputChange(field.name, e.target.value)
											}
											required={field.required ?? true}
											className='w-full'
										/>
									)}
								</div>
							)
					)}
					<Button type='submit' className='w-full'>
						Сохранить
					</Button>
				</form>
			</DialogContent>
		</Dialog>
	)
}
