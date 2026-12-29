'use client'

import { ErrorMessage } from '@hookform/error-message'
import { useFormContext } from 'react-hook-form'

import { Shell } from '@/components/Compose'
import { Body } from '@/components/Content'
import { FieldError, Label } from '@/components/Form/Fields'
import { slugify, toTitleCase } from '@/lib/helpers'
import { cn } from '@/lib/utils'

const TextInput = ({
	id,
	name,
	label,
	placeholder,
	textarea = false,
	hideLabel = true,
	required = false,
	validate = {},
	className,
	...props
}) => {
	label = label || toTitleCase(name)
	placeholder = placeholder || label

	const {
		register,
		formState: { errors },
	} = useFormContext()

	console.log({ props })

	return (
		<div
			className={cn(
				'field',
				className,
				props.type === 'hidden' && 'hidden',
				errors[name] && 'error',
			)}
		>
			{/* Label */}
			<Label
				id={id || name}
				label={label}
				required={required}
				className={hideLabel && 'sr-only'}
			/>

			{/* Input */}
			<Shell
				id={id || name}
				as={props.type === 'textarea' ? 'textarea' : 'input'}
				{...props}
				placeholder={placeholder ?? label}
				{...register(name, { required, ...validate })}
			/>

			<ErrorMessage
				name={name}
				errors={errors}
				render={({ message }) => (
					<FieldError status={message ?? 'Required Field'} />
				)}
			/>
		</div>
	)
}

export { TextInput }
