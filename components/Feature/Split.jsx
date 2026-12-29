import { Container, Section } from '@/components/Compose'
import { Thread } from '@/components/Content'
import { Parallax } from '@/components/Interactive'
import { AspectImage } from '@/components/Media'
import { bgColor, colorUtil, textColor } from '@/lib/helpers'
import { cn } from '@/lib/utils'

const FeatureSplit = ({
	color,
	img,
	position,
	close,
	dataset,
	...contentProps
}) => {
	return (
		<Section
			className={cn('pl-8 md:pl-16 xl:pl-24 z-2', bgColor(color))}
			dataset={dataset}
		>
			<div
				className={cn(
					'__bg',
					close &&
						'rounded-bl-4xl md:rounded-bl-6xl xl:rounded-bl-7xl',
				)}
			>
				<Container layout='grid' cols={2} className='__xs' gap='lg'>
					<div
						className={cn(
							'md:pt-fluid space-y-8',
							position === 'Right' ? 'order-2' : 'max-md:order-2',
						)}
					>
						{/* Content */}
						<Thread
							{...contentProps}
							linkProps={{
								color: [colorUtil(color), 'primary'],
								variant: ['solid', 'stroke'],
							}}
							className={{
								thread: 'lg:max-w-lg xl:max-w-2xl pr',
								subtitle: cn(
									'__label __brief __xs',
									textColor(color, 800),
								),
							}}
						/>
					</div>

					<AspectImage
						img={img}
						h={12}
						className={{
							figure: cn(
								'max-md:order-1 overflow-hidden',
								'md:aspect-w-7 md:aspect-h-8',
							),
							// img: 'rounded-2xl xl:rounded-2xl',
							img: cn(
								'rounded-xl md:rounded-xl xl:rounded-2xl', // Round sides
								close &&
									'rounded-bl-3xl md:rounded-bl-4xl xl:rounded-bl-5xl', // Flat side
							),
						}}
					/>
				</Container>
			</div>
		</Section>
	)
}

export { FeatureSplit }
