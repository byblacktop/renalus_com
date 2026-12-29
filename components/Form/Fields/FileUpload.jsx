'use client'

import { useEffect, useRef, useState } from 'react'
import {
	DocumentPlusIcon,
	DocumentTextIcon,
} from '@heroicons/react/24/outline'
import { FileDrop } from 'react-file-drop'
import { useFormContext, useWatch } from 'react-hook-form'

import { FieldHelper } from '@/components/Form/Field'
import { Flex, LoadingDots } from '@/components/UI'
import { supabase } from '@/lib/supabase/client'
import { cn } from '@/lib/utils'
import { invalidHref } from '@/helpers/links'
import { shortFileName, slugify } from '@/helpers/strings'

const BUCKET = process.env.NEXT_PUBLIC_SUPABASE_BUCKET

const UPLOAD_MESSAGE = [
	'or drag and drop',
	'Step 1 of 2: Uploading',
	'Step 2 of 2: Processing',
	'Document Uploaded',
]

const FileUpload = ({
	id: defaultId,
	name: defaultName,
	label,
	helper,
	placeholder,
	folder = 'resumes',
	suffix = '',
}) => {
	const name = defaultName ?? defaultId
	const id = defaultId ?? defaultName

	// Form State
	const { setValue, register } = useFormContext()
	const docURL = useWatch({ name })

	// Local State
	const [loading, setLoading] = useState(false)
	const [progress, setProgress] = useState(0)
	const [step, setStep] = useState(0)
	const [inFrame, setInFrame] = useState(false)
	const [error, setError] = useState('')

	// Refs
	const inputRef = useRef(null)

	// Functions
	const getFileUrl = async f =>
		await supabase.storage
			.from(BUCKET)
			.createSignedUrl(f, 365 * 24 * 60 * 60)

	const handleUpload = async files => {
		if (files.length < 1) return

		// Reset UI
		setError('')
		setLoading(true)
		setInFrame(false)

		// try
		try {
			// Update UI
			setStep(1)

			// Get file info
			const file = files[0]
			const { path, fileName: docName } = getFilePath(
				file,
				folder,
				suffix,
			)

			// Upload file to storage
			const { data: uploadData, error: uploadError } =
				await supabase.storage
					.from(BUCKET)
					.upload(path, file, { upsert: true })

			if (uploadError?.message) throw new Error(uploadError?.message)

			// Save file path to form
			setStep(2)

			// Get signed private URL (1 year expiration)
			const { data: urlData, error: urlError } =
				await getFileUrl(path)
			const url = urlData?.signedUrl

			if (urlError?.message || invalidHref(url))
				throw new Error(urlError?.message || 'Invalid file URL')

			// Update form state
			setValue(name, url)
		} catch (err) {
			// Notify on errors
			setError(err.message)
		} finally {
			// Cleanup
			setLoading(false)
			setProgress(0)
			setStep(0)
		}
	}

	// Effects
	useEffect(() => {
		if (docURL && invalidHref(docURL))
			getFileUrl(docURL)
				.then(({ data }) => {
					if (invalidHref(data?.signedUrl))
						throw new Error('Invalid file URL')

					setValue(name, data?.signedUrl)
				})
				.catch(err => {
					console.error('Error getting file url', err)
				})
	}, [docURL])

	return (
		<fieldset
			key={`${name}__upload`}
			className='py-4 md:py-8 mt-2 md:mt-6 border-t border-indigo/20'
		>
			<Flex className='max-md:flex-wrap' gap='md'>
				<Flex
					layout='stack'
					gap='3xs'
					items='start'
					className='max-md:w-full md:flex-1'
				>
					<label htmlFor={id} className='h4 __2xs font-heading'>
						{label}
					</label>
					{placeholder && (
						<p className='__xs italic text-indigo'>{placeholder}</p>
					)}
				</Flex>

				<div className='max-md:w-full md:flex-3'>
					<FileDrop
						onDragLeave={() => setInFrame(false)}
						onDrop={handleUpload}
						onDragOver={() => {
							setInFrame(true)
						}}
					>
						<div
							id='artworkDropzone'
							className={cn(
								'relative px-4 py-8 transition-all duration-200 border rounded-md',
								{
									'bg-indigo-100/50 border-indigo-700': inFrame,
									'border-indigo-600 border-dashed text-indigo':
										!docURL,
									'bg-green-200/30 border border-green-800/50 text-green-800':
										docURL,
								},
							)}
						>
							{error && (
								<div className='absolute top-5 left-0 w-full flex flex-col items-center'>
									<p className='text-red'>{error}</p>
								</div>
							)}

							<div className='space-y-2 flex flex-col place-items-center'>
								{loading ? (
									<Loading progress={progress} />
								) : docURL ? (
									<FileNameDisplay name={docURL} />
								) : (
									<DocumentPlusIcon className='w-7 h-7 text-gray-500' />
								)}

								<div>
									<label
										htmlFor={`${name}__file`}
										className='__xs h5 flex justify-center space-x-1'
									>
										{!loading && !docURL && (
											<span className='border-b-2 border-indigo-300 cursor-pointer'>
												Upload a file
											</span>
										)}

										{(!docURL || loading) && (
											<span>{UPLOAD_MESSAGE[step]}</span>
										)}
									</label>
								</div>

								{docURL && (
									<h6
										className={cn(
											'__xs font-semibold',
											loading && 'invisible',
										)}
									>
										Drop another file to replace
									</h6>
								)}

								<input
									type='file'
									ref={inputRef}
									className='sr-only'
									id={`${id}__file`}
									name={`${name}__file`}
									onChange={e => handleUpload(e.target.files)}
								/>
								<input
									type='hidden'
									name={name}
									id={id}
									{...register(name)}
								/>
							</div>
						</div>
					</FileDrop>
					<p className='__2xs italic text-indigo'>
						Please upload .PDF file if possible. We also accept .DOCX
						and .DOC files.
					</p>
					<FieldHelper helper={helper} />
				</div>
			</Flex>
		</fieldset>
	)
}

const Loading = ({ progress, message }) => (
	<div className='flex items-center justify-center gap mx-auto text-center'>
		{/* <div>{progress}%</div> */}
		<LoadingDots color='dark' />
	</div>
)

const FileNameDisplay = ({ name }) => (
	<div className='flex items-center justify-center w-full h-12 p-3 mx-auto space-x-2 text-center'>
		<DocumentTextIcon className='w-7 h-7 text-success-800' />
		<p className='__xs font-semibold'>{shortFileName(name)}</p>
	</div>
)

const handleProgress = setProgress => event =>
	setProgress(Math.round((event.loaded * 100) / event.total))

const getFileName = (file, suffix = '') => {
	const fileParts = file.name.split('.')

	if (!suffix) suffix = String(new Date().getTime())

	return [
		[slugify(fileParts[0]), suffix].filter(Boolean).join('__'),
		['.', fileParts[1]].join(''),
	].join('')
}

export const getFilePath = (file, folder, suffix = '') => {
	const fileName = getFileName(file, suffix)

	const now = new Date()
	const path = [
		folder,
		now.getUTCFullYear(),
		now.getMonth() + 1,
		fileName,
	].join('/')

	return {
		path,
		fileName,
	}
}

export { FileUpload }
