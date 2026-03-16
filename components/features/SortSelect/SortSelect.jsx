import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'

export function SortSelect({ value, onValueChange }) {
	return (
		<Select value={value} onValueChange={onValueChange}>
			<SelectTrigger className='w-[180px]'>
				<SelectValue placeholder='Сортировать по' />
			</SelectTrigger>
			<SelectContent>
				<SelectItem value='popularity'>По популярности</SelectItem>
				<SelectItem value='price-desc'>По убыванию цены</SelectItem>
				<SelectItem value='price-asc'>По возрастанию цены</SelectItem>
			</SelectContent>
		</Select>
	)
}
