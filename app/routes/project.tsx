import { createFileRoute, redirect } from '@tanstack/react-router'

import { validateRootSearch } from '@lib/locale'

// The page moved to /projects: links shared before the rename keep working, language included
export const Route = createFileRoute('/project')({
	validateSearch: validateRootSearch,
	beforeLoad: ({ search }) => {
		throw redirect({ to: '/projects', search, statusCode: 301 })
	}
})
