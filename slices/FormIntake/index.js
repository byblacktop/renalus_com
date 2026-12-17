import { Contact, Intake } from '@/components/CallToAction'
import { Shell } from '@/components/Compose'
import { getSliceData, resolveProps } from '@/lib/utils'

const layouts = {
	default: Contact,
	intake: Intake,
}

const resolver = {
	color: 'None',
}

const FormIntake = ({
	slice: { primary, variation, slice_type },
	context,
}) => {
	return (
		<Shell
			as={layouts[variation] ?? layouts.default}
			isSection={!layouts[variation] || variation === 'default'}
			className={{ subtitle: '__label __brief __xs' }}
			{...getSliceData(slice_type, variation)}
			{...resolveProps(primary, resolver)}
			{...context}
		/>
		// <Contact
		// 	{...getSliceData(slice_type, variation, primary.color)}
		// 	{...resolveProps(primary, resolver)}
		// 	{...context}
		// />
	)
}

export default FormIntake
