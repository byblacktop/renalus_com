import { SHORT_NAME, SITE_NAME } from './constants'

// TODO: Update after testing
export const FORM_EMAILS = {
	from: `${SITE_NAME} <renalus@send.blacktop.me>`,
	recipients: [
		`${SITE_NAME} Webmaster <ralph@blacktop.me>`,
		// `${SITE_NAME} Admin <careers@renalus.com>`,
	],
}

export const contact = {
	fields: [
		{
			type: 'text',
			label: 'Name',
			placeholder: 'John Doe',
			helper: 'Please enter your full name',
			required: true,
		},
		{
			type: 'text',
			label: 'Email',
			placeholder: 'name@mail.com',
			required: true,
		},
		{
			type: 'text',
			label: 'Phone',
			placeholder: '(123) 456-7890',
		},
		{
			type: 'select',
			label: 'Preferred Location',
			options: ['Florida', 'Alabama'],
		},
		{
			type: 'file',
			label: 'Resume',
			placeholder: 'Upload your resume',
			required: true,
		},
		{
			type: 'textarea',
			name: 'message',
			label: 'How can we help?',
			placeholder: `Hello, ${SHORT_NAME}`,
			stretch: true,
		},
	],
}
