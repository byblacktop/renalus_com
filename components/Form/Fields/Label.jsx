import { cn } from '@/lib/utils'

const Label = ({ id, label, required, className }) => {
	return (
		<label htmlFor={id} className={cn('label __sm', className)}>
			{label}
			{required && <em className='text-danger-400'>*</em>}
		</label>
	)
}

export { Label }
