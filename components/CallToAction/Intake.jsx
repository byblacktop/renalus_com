import { Button } from '@/components/UI/Button'
import { Flex } from '@/components/UI/Flex'
import { Container, Section } from '@/components/Compose'
import { Prose, Thread } from '@/components/Content'
import { EmailForm } from '@/components/Form'
import { FORM_EMAILS } from '@/lib/forms'
import { isCta, validLink } from '@/lib/helpers/links'
import { gap } from '@/lib/tw'
import { cn, kn } from '@/lib/utils'

const arrows = {
	default: {
		default: true,
	},
	scroll: {
		direction: 'down',
	},
}

const Intake = ({
	items,
	fields,
	recipients,
	dataset,
	...contentProps
}) => {
	return (
		<Section dataset={dataset} className={cn('bg-indigo-900 z-2')}>
			{/* Intro Content */}
			<Container className='__sm'>
				<div className={cn('grid lg:grid-cols-12', gap.md)}>
					<div className='max-w-lg lg:col-span-5'>
						<Thread
							layout={{ lead: 'reverse' }}
							className={{
								title: '__sm h2',
								subtitle: '__label __brief __xs text-blue-800',
							}}
							linkProps={{
								color: ['highlight', 'dark'],
								variant: ['solid', 'stroke'],
								arrow: [
									{ default: true },
									{ direction: 'downRight' },
								],
							}}
							{...contentProps}
						/>
						{/* Separator */}
						<div className='h-px border-b border-slate-500/20 mb-8 md:mb-10 pb-8 md:pb-10' />

						<div className={cn('grid', gap.prose)}>
							{items?.map(item => (
								<ContactInfo key={kn(item)} {...item} />
							))}
						</div>
					</div>

					<EmailForm
						className='bg-slate-50 p-8 md:p-12 h-full rounded-2xl lg:col-span-7'
						data-theme='dark'
						fields={fields}
						{...FORM_EMAILS}
					/>
				</div>
			</Container>

			<div
				className={cn(
					'absolute inset-0 bg-bg',
					'rounded-2xl sm:rounded-3xl md:rounded-4xl',
				)}
			/>
		</Section>
	)
}

const ContactInfo = ({ links, title, arrow }) => {
	return (
		<Flex layout='stack' gap='3xs'>
			<h6 className='__label __xs text-slate/70'>{title}</h6>

			{links?.map(link => (
				<div key={kn(link)}>
					{validLink(link) ? (
						<Button
							link={link}
							variant='stroke'
							arrow={isCta(link) ? undefined : { default: true }}
						/>
					) : (
						<span className='btn btn-stroke btn-primary'>
							{link.text}
						</span>
					)}
				</div>
			))}
		</Flex>
	)
}

export { Intake }
