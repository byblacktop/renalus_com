import { Container, Section } from '@/components/Compose'
import { Prose } from '@/components/Content'
import { EmailForm } from '@/components/Form'
import { Button, Flex, Grid } from '@/components/UI'
import { contact } from '@/lib/forms'
import { invalidArrObjectData } from '@/lib/helpers'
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

const Contact = ({ items, dataset, ...contentProps }) => {
	return (
		<Section dataset={dataset} className='__hero'>
			<Container width='xs'>
				<Flex gap={0} className='divide-x divide-slate-400/50'>
					<div className='max-w-2xl md:pr-16'>
						{/* Intro Content */}
						<Prose
							leadProps={{ layout: 'reverse' }}
							className={{
								subtitle: '__label __brief __xs text-blue-800',
							}}
							{...contentProps}
						/>
					</div>

					{/* Contact Info Links */}
					<Flex layout='stack' gap='base' className='md:pl-16'>
						{items.map((item, i) => (
							<ContactInfo
								key={kn(item)}
								arrow={{
									default: true,
								}}
								{...item}
							/>
						))}
					</Flex>
				</Flex>
			</Container>
		</Section>
	)
}

const ContactInfo = ({ links, title, arrow }) => {
	return (
		<Flex layout='stack' gap='3xs'>
			<h6 className='__label __xs text-slate/70'>{title}</h6>

			{links?.map((link, i) => (
				<div key={kn(link)}>
					{link.url ? (
						<Button link={link} variant='stroke' arrow={arrow} />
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

export { Contact }
