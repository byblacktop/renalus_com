// const LoadingDots = ({
// 	beforeText,
// 	afterText,
// 	color = 'white',
// 	size = 2,
// }) => (
// 	<div>
// 		{beforeText && <span>{beforeText}</span>}
// 		<span className='invisible'>•</span>
// 		<div className='inline-flex text-center items-center space-x-2'>
// 			<span
// 				className={`w-${size} h-${size} rounded-full bg-${color} bg-opacity-70 animate-loader`}
// 			/>
// 			<span
// 				className={`w-${size} h-${size} rounded-full bg-${color} bg-opacity-70 animate-loader-delay-200`}
// 			/>
// 			<span
// 				className={`w-${size} h-${size} rounded-full bg-${color} bg-opacity-70 animate-loader-delay-400`}
// 			/>
// 		</div>
// 		<span className='invisible'>•</span>
// 		{afterText && <span className='btn btn-util'>{afterText}</span>}
// 	</div>
// )

// export { LoadingDots }

import { cva } from 'cva'

import { cn } from '@/lib/utils'

const variants = cva('rounded-full', {
	variants: {
		color: {
			light: 'bg-white/60',
			dark: 'bg-black/60',
			white: 'bg-white/60',
			black: 'bg-black/60',
		},

		size: {
			xs: 'size-1',
			sm: 'size-1.5',
			md: 'size-2',
			lg: 'size-2.5',
			xl: 'size-3',
			'2xl': 'size-3.5',
		},
	},

	defaultVariants: {
		color: 'light',
		size: 'md',
	},
})

const LoadingDots = ({
	beforeText,
	afterText,
	color = 'dark',
	size = 'md',
}) => (
	<div>
		{beforeText && <span>{beforeText}</span>}
		<span className='invisible'>•</span>
		<div className='inline-flex text-center items-center space-x-2'>
			<span
				className={cn('animate-loader', variants({ size, color }))}
			/>
			<span
				className={cn(
					'animate-loader-delay-200',
					variants({ size, color }),
				)}
			/>
			<span
				className={cn(
					'animate-loader-delay-400',
					variants({ size, color }),
				)}
			/>
		</div>
		<span className='invisible'>•</span>
		{afterText && <span>{afterText}</span>}
	</div>
)

export { LoadingDots }
