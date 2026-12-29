import { Button } from '@/components/UI/Button'
import { Flex } from '@/components/UI/Flex'
import { Container, Section } from '@/components/Compose'
import { Prose } from '@/components/Content'
import { EmailForm } from '@/components/Form'
import { contact } from '@/lib/forms'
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

const Intake = ({ items, fields, dataset, ...contentProps }) => {
	return (
		<Section dataset={dataset}>
			{/* Intro Content */}
			<Container className='__sm'>
				<div className={cn('grid sm:grid-cols-2', gap['2xl'])}>
					<div className='max-w-lg mx-auto'>
						<Prose
							layout={{ lead: 'reverse' }}
							className={{
								title: '__sm h2',
								subtitle: '__label __brief __xs text-blue-800',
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
						// cols={2}
						className='bg-slate-50 p-8 md:p-12 h-full rounded-2xl overflow-hidden'
						data-theme='dark'
						fields={fields}
					/>
				</div>
			</Container>
		</Section>
	)
}

const ContactInfo = ({ links, title, arrow }) => {
	return (
		<Flex layout='stack' gap='3xs'>
			<h6 className='__xs  text-slate'>{title}</h6>

			{links?.map((link, i) => (
				<div key={kn(link)}>
					{link.url ? (
						<Button
							link={link}
							variant='stroke'
							arrow={arrow}
							className='pl-0'
							color='primary'
						/>
					) : (
						<span className='btn btn-stroke btn-white'>
							{link.text}
						</span>
					)}
				</div>
			))}
		</Flex>
	)
}

export { Intake }
