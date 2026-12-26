import { useEffect } from 'react'
import { createFileRoute, useRouter } from '@tanstack/react-router'

import { AdminDashboard } from '@components/admin/admin-dashboard'
import { getAdminDashboard } from '@lib/admin'

type AdminSearch = { key?: string }

// Private panel: no nav link, no sitemap or smoke-test entry, and the server answers 404 without the key or its cookie
export const Route = createFileRoute('/admin')({
	validateSearch: (search: Record<string, unknown>): AdminSearch => ({ key: typeof search.key === 'string' ? search.key : undefined }),
	loaderDeps: ({ search }) => ({ key: search.key }),
	loader: ({ deps }) => getAdminDashboard({ data: deps }),
	head: () => ({
		meta: [{ title: 'Panel' }, { name: 'robots', content: 'noindex, nofollow' }]
	}),
	component: AdminPage
})

function AdminPage() {
	const data = Route.useLoaderData()
	const router = useRouter()

	// A phone keeps the tab open for days: coming back to it fetches fresh numbers
	useEffect(() => {
		function refresh() {
			if (document.visibilityState === 'visible') void router.invalidate()
		}
		document.addEventListener('visibilitychange', refresh)
		return () => document.removeEventListener('visibilitychange', refresh)
	}, [router])

	return <AdminDashboard data={data} />
}
