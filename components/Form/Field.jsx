'use client'

import { useEffect } from 'react'
import { useFormContext, useWatch } from 'react-hook-form'

import { Slot } from '@/components/Compose'
import {
	Checkbox,
	FileUpload,
	Helper,
	Radio,
	Range,
	SelectInput,
	TextArea,
	TextInput,
} from '@/components/Form/Fields'
// TODO: Figure out why importing this causes a hydration error
// import { FileUpload } from '@/components/Form/Fields/FileUpload'
import { validObject } from '@/lib/helpers/objects'
import { slugify } from '@/lib/helpers/strings'
import { cn, cp } from '@/lib/utils'

const inputs = {
	text: TextInput,
	textarea: TextArea,
	email: TextInput,
	number: TextInput,
	radio: Radio,
	checkbox: Checkbox,
	select: SelectInput,
	range: Range,
	file: FileUpload,
	title: ({ label, className }) => (
		<h4 className={className}>{label}</h4>
	),
}

const Field = ({ field, className }) => {
	if (!inputs.hasOwnProperty(field.type)) return

	const { uid, helper, watch, ...fieldProps } = field

	const props = !!watch ? { field, watch } : {}

	return (
		<Slot
			as={!!watch ? WatchField : 'div'}
			className={cn(cp(className, 'field', true))}
		>
			<Slot
				as={inputs[field.type] || TextInput}
				id={uid}
				name={slugify(field.label)}
				{...fieldProps}
			/>

			{field.type !== 'file' && <FieldHelper helper={helper} />}
		</Slot>
	)
}

export const FieldHelper = ({ helper }) => {
	if (!helper) return

	return <Helper>{helper}</Helper>
}

const getWatch = watch => {
	if (validObject(watch)) return watch

	return {
		name: watch,
		value: [1, '1', 'Yes'],
	}
}

const WatchField = ({
	field,
	watch,
	// watchValue = [1, '1', 'Yes'],
	...props
}) => {
	const { setValue, getValues } = useFormContext()
	const { name, value } = getWatch(watch)
	const show = useWatch({ name })

	useEffect(() => {
		const value = getValues(field.id)
		// if (
		// 	[0, '0', 'No'].includes(show) &&
		// 	[1, '1', 'Yes', undefined].includes(value)
		// )
		// 	setValue(field.id, field.type === 'date' ? '2026-01-01' : 'N/A')
	}, [show])

	if (value.includes(show)) return <div {...props} />

	return
}

export { Field }
