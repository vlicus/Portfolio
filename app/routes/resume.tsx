import { createFileRoute, redirect } from '@tanstack/react-router'

import { validateRootSearch } from '@lib/locale'

// The resume page is gone (the header offers the CV download): old links land on the home page, language included
export const Route = createFileRoute('/resume')({
	validateSearch: validateRootSearch,
	beforeLoad: ({ search }) => {
		throw redirect({ to: '/', search, statusCode: 301 })
	}
})
