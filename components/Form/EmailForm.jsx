'use client'

import { useState } from 'react'
import { Transition } from '@headlessui/react'

import { Field } from '@/components/Form'
import { gap } from '@/lib/tw'
import { cn, kn } from '@/lib/utils'
import { addRow } from '@/actions/db'
import { sendEmail } from '@/actions/mail'
import { FormMessage } from './/Message'
import { Checkbox, SelectInput, Submit, TextInput } from './Fields'
import { Form } from './Form'

const fieldVariants = {
	text: TextInput,
	textarea: TextInput,
	select: SelectInput,
	checkbox: Checkbox,
}

const EmailForm = ({
	to,
	from,
	fields,
	cols = 2,
	submitText = 'Send Resume',
	loadingText = 'Sending',
	className,
}) => {
	const [submitting, setSubmitting] = useState(false)
	const [showMessage, setShowMessage] = useState(false)
	const [success, setSuccess] = useState(false)

	const handleSubmit = async values => {
		setSubmitting(true)

		try {
			// Save to db
			const { success, error, data } = await addRow(values)

			if (error) throw new Error(error.message)

			// Send email
			const response = await sendEmail({ to, from, ...values })

			if (!response.success) throw new Error(response.error)

			setSuccess(true)
		} catch (e) {
			console.error(e.message)
			setSuccess(false)
		} finally {
			setShowMessage(true)
			setSubmitting(false)
		}
	}

	return (
		<Form handleSubmit={handleSubmit} className={className}>
			<Transition show={showMessage}>
				<div className=''>
					<FormMessage type={success ? 'success' : 'error'} />
				</div>
			</Transition>

			<Transition show={!showMessage}>
				<div className='space-y-4 lg:space-y-6'>
					<div
						className={cn(
							'grid grid-cols-1',
							cols === 2 && 'md:grid-cols-2',
							gap.sm,
						)}
					>
						{fields?.filter(Boolean).map(({ stretch, ...field }) => {
							return (
								<Field
									key={kn(field)}
									field={field}
									className={cn({
										'sm:col-span-2':
											cols === 2 &&
											(stretch ||
												['checkbox', 'textarea', 'upload'].includes(
													field.type,
												)),
									})}
								/>
							)
						})}
					</div>

					<div className='text-right'>
						<Submit
							color='dark'
							cta={true}
							text={submitText}
							loading={submitting}
							loadingText={loadingText}
							arrow={{
								default: true,
								loop: true,
								className: 'bg-red',
							}}
						/>
					</div>
				</div>
			</Transition>
		</Form>
	)
}

export { EmailForm }
