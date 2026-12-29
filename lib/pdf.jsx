import React from 'react'
import {
	Document,
	Page,
	renderToBuffer,
	StyleSheet,
	Text,
	View,
} from '@react-pdf/renderer'

import { formattedDateTime } from '@/lib/helpers/dates'
import { slugify, toTitleCase } from '@/lib/helpers/strings'

const styles = StyleSheet.create({
	page: {
		paddingTop: 108,
		paddingBottom: 44,
		paddingHorizontal: 48,
		fontFamily: 'Helvetica',
		fontSize: 9,
		color: '#2d2d36',
	},
	header: {
		position: 'absolute',
		top: 36,
		left: 48,
		right: 48,
	},
	title: {
		fontFamily: 'Helvetica-Bold',
		fontSize: 14,
		marginBottom: 6,
	},
	metaRow: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		marginBottom: 8,
	},
	meta: {
		fontSize: 9,
		color: '#55575d',
	},
	rule: {
		borderBottomWidth: 1,
		borderBottomColor: '#2d2d36',
		marginBottom: 8,
	},
	tableHeader: {
		flexDirection: 'row',
		backgroundColor: '#2d2d36',
	},
	headerKey: {
		width: '36%',
		padding: 8,
		color: '#ffffff',
		fontFamily: 'Helvetica-Bold',
		fontSize: 8,
	},
	headerValue: {
		width: '64%',
		padding: 8,
		color: '#ffffff',
		fontFamily: 'Helvetica-Bold',
		fontSize: 8,
	},
	row: {
		flexDirection: 'row',
		borderBottomWidth: 0.5,
		borderBottomColor: '#d1d1d5',
		borderLeftWidth: 0.5,
		borderRightWidth: 0.5,
		borderLeftColor: '#d1d1d5',
		borderRightColor: '#d1d1d5',
	},
	stripe: {
		backgroundColor: '#f8f7f5',
	},
	key: {
		width: '36%',
		padding: 8,
		fontFamily: 'Helvetica-Bold',
		borderRightWidth: 0.5,
		borderRightColor: '#d1d1d5',
	},
	value: {
		width: '64%',
		padding: 8,
		fontFamily: 'Helvetica',
	},
	footer: {
		position: 'absolute',
		bottom: 22,
		left: 48,
		right: 48,
		flexDirection: 'row',
		justifyContent: 'space-between',
	},
	footerText: {
		fontSize: 8,
		color: '#55575d',
	},
})

//// Field formatting
//
const formatLabel = key =>
	toTitleCase(String(key ?? '').replace(/_/g, '-'))

const formatValue = value => {
	if (value == null || value === '') return ''
	if (typeof value === 'boolean') return value ? 'Yes' : 'No'
	if (typeof value === 'number') return String(value)
	if (typeof value === 'string') return value.trim()
	if (Array.isArray(value))
		return value.map(formatValue).filter(Boolean).join(', ')

	try {
		return JSON.stringify(value, null, 2)
	} catch {
		return String(value)
	}
}

const getFilename = fields => {
	const name =
		fields.organization_name ||
		fields.contact_name ||
		fields.name ||
		'submission'
	const date = new Date().toISOString().slice(0, 10)

	return `jbf-${slugify(String(name))}-${date}.pdf`
}

//// Document
//
const FieldsDocument = ({ siteName, submitted, entries, subject }) => (
	<Document
		title={`${siteName} Application Request`}
		author={siteName}
		creator={siteName}
		subject={subject}
	>
		<Page size='LETTER' style={styles.page} wrap>
			<View style={styles.header} fixed>
				<Text style={styles.title}>{siteName}</Text>
				<View style={styles.metaRow}>
					<Text style={styles.meta}>Application Request</Text>
					<Text style={styles.meta}>{submitted}</Text>
				</View>
				<View style={styles.rule} />
				<View style={styles.tableHeader}>
					<Text style={styles.headerKey}>Field</Text>
					<Text style={styles.headerValue}>Response</Text>
				</View>
			</View>

			{entries.map((entry, index) => (
				<View
					key={`${entry.key}-${index}`}
					style={
						index % 2 === 1 ? [styles.row, styles.stripe] : styles.row
					}
					wrap={false}
					minPresenceAhead={18}
				>
					<Text style={styles.key}>{entry.key}</Text>
					<Text style={styles.value}>{entry.value}</Text>
				</View>
			))}

			<View style={styles.footer} fixed>
				<Text style={styles.footerText}>{siteName}</Text>
				<Text
					style={styles.footerText}
					render={({ pageNumber, totalPages }) =>
						`Page ${pageNumber} of ${totalPages}`
					}
				/>
			</View>
		</Page>
	</Document>
)

//// Public API
//
export const createFieldsPdf = async (fields = {}, subject) => {
	const siteName =
		process.env.NEXT_PUBLIC_SITE_NAME || 'James Banks Foundation'
	const submitted = formattedDateTime(new Date())
	const entries = Object.entries(fields).map(([key, value]) => ({
		key: formatLabel(key),
		value: formatValue(value),
	}))

	const content = await renderToBuffer(
		<FieldsDocument
			siteName={siteName}
			submitted={submitted}
			entries={entries}
			subject={subject}
		/>,
	)

	return {
		filename: getFilename(fields),
		content: Buffer.isBuffer(content)
			? content
			: Buffer.from(content),
		contentType: 'application/pdf',
	}
}
