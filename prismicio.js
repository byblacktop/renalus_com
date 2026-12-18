import { createClient as baseCreateClient } from '@prismicio/client'
import { enableAutoPreviews } from '@prismicio/next'

import config from './prismic.config.json'

/**
 * The project's Prismic repository name.
 */
export const repositoryName =
	process.env.NEXT_PUBLIC_PRISMIC_ENVIRONMENT || config.repositoryName

/**
 * Creates a Prismic client for the project's repository. The client is used to
 * query content from the Prismic API.
 *
 * @param {prismic.ClientConfig} config - Configuration for the Prismic client.
 */
const fetchOptions =
	process.env.NODE_ENV === 'production'
		? { next: { tags: ['prismic'] }, cache: 'force-cache' }
		: { next: { revalidate: 5 } }

export const createClient = (config = {}) => {
	const client = baseCreateClient(repositoryName, {
		routes: config.routes,
		fetchOptions,
		...config,
	})

	enableAutoPreviews({ client })

	return client
}
