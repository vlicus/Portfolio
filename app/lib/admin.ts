import { createHash, createHmac, timingSafeEqual } from 'node:crypto'
import { notFound, redirect } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { getCookie, setCookie } from '@tanstack/react-start/server'

export type Count = { label: string; value: number }

type Dimension = 'requestPath' | 'referrerHostname' | 'country' | 'deviceType' | 'environment'
type Row = { visitors: number; pageviews: number; timestamp?: string } & Partial<Record<Dimension, string | null>>

const cookieName = 'admin'
const dayMs = 24 * 60 * 60 * 1000
const analyticsUrl = 'https://api.vercel.com/v1/query/web-analytics/visits/aggregate'
// The API's own bucket for whatever falls past the limit
const othersBucket = 'Others'

const pageLabels: Record<string, string> = { '/': 'Inicio', '/about': 'Sobre mí', '/projects': 'Proyectos', '/resume': 'CV' }
const deviceLabels: Record<string, string> = { desktop: 'Escritorio', mobile: 'Móvil', tablet: 'Tablet' }
// Fixed time zones, so the server renders the same text the browser hydrates; the API's days start at UTC midnight
const dayFormat = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', timeZone: 'UTC' })
const timeFormat = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Madrid' })
const countryNames = new Intl.DisplayNames(['es'], { type: 'region' })

// Hashing first gives both sides the same length, which timingSafeEqual needs
function sameSecret(a: string, b: string) {
	const digest = (value: string) => createHash('sha256').update(value).digest()
	return timingSafeEqual(digest(a), digest(b))
}

// Derived from the key, so changing ADMIN_KEY in Vercel signs every device out
function sessionToken(adminKey: string) {
	return createHmac('sha256', adminKey).update('admin-session').digest('hex')
}

// Anyone without the key or the cookie gets the same 404 as a page that does not exist
function authorize(key: string | undefined) {
	const adminKey = process.env.ADMIN_KEY
	// A missing or short key would leave the panel guessable
	if (!adminKey || adminKey.length < 32) throw notFound()

	if (key !== undefined) {
		if (!sameSecret(key, adminKey)) throw notFound()
		// Path / because client-side refreshes reach the server through /_serverFn, not /admin
		setCookie(cookieName, sessionToken(adminKey), { httpOnly: true, secure: true, sameSite: 'lax', path: '/', maxAge: (90 * dayMs) / 1000 })
		// Takes the key out of the address bar and the history entry
		throw redirect({ to: '/admin' })
	}

	if (!sameSecret(getCookie(cookieName) ?? '', sessionToken(adminKey))) throw notFound()
}

async function aggregate(by: string[], days: number, filter?: string): Promise<Row[]> {
	const { VERCEL_ANALYTICS_TOKEN: token, VERCEL_ANALYTICS_PROJECT: projectId, VERCEL_ANALYTICS_TEAM: teamId } = process.env
	if (!token || !projectId) throw new Error('Faltan las variables VERCEL_ANALYTICS_TOKEN o VERCEL_ANALYTICS_PROJECT')

	const now = Date.now()
	const params = new URLSearchParams({ projectId, since: new Date(now - days * dayMs).toISOString(), until: new Date(now).toISOString(), limit: '100' })
	if (teamId) params.set('teamId', teamId)
	if (filter) params.set('filter', filter)
	for (const dimension of by) params.append('by', dimension)

	const response = await fetch(`${analyticsUrl}?${params}`, { headers: { Authorization: `Bearer ${token}` } })
	if (!response.ok) throw new Error(`Vercel Analytics respondió ${response.status}`)
	const { data } = (await response.json()) as { data: Row[] }
	return data
}

function byValue(totals: Map<string, number>, limit = Infinity): Count[] {
	return [...totals]
		.map(([label, value]) => ({ label, value }))
		.sort((a, b) => b.value - a.value)
		.slice(0, limit)
}

// Visitors per label, top six. Summing merged labels is close to exact: a visit comes either with a ref or without one.
function rank(rows: Row[], dimension: Dimension, labelOf: (value: string) => string): Count[] {
	const totals = new Map<string, number>()
	for (const row of rows) {
		const value = row[dimension] ?? ''
		if (value === othersBucket) continue
		const label = labelOf(value)
		totals.set(label, (totals.get(label) ?? 0) + row.visitors)
	}
	return byValue(totals, 6)
}

function pageLabel(path: string) {
	return pageLabels[path] ?? path
}

type CompanyTotals = { pageviews: number; lastVisit: string; pages: Map<string, number>; visitorsByDay: Map<string, number> }

// Rows are one per /ref/<company>/<page> and day, most of them zero
function toCompanies(rows: Row[]) {
	const companies = new Map<string, CompanyTotals>()
	for (const { requestPath, timestamp = '', visitors, pageviews } of rows) {
		// '/ref/acme/projects' splits into ['', 'ref', 'acme', 'projects']; the Others bucket has no company
		const [, , name, ...rest] = (requestPath ?? '').split('/')
		if (!name || !pageviews) continue

		const company = companies.get(name) ?? { pageviews: 0, lastVisit: '', pages: new Map(), visitorsByDay: new Map() }
		const page = pageLabel(`/${rest.join('/')}`)
		company.pageviews += pageviews
		if (timestamp > company.lastVisit) company.lastVisit = timestamp
		company.pages.set(page, (company.pages.get(page) ?? 0) + pageviews)
		// shortcut: the API counts visitors per page and day, not per company, so this takes the busiest page each day; it misses someone who skips that page and counts a return visit on another day again. Query each company on its own if the numbers look off.
		company.visitorsByDay.set(timestamp, Math.max(company.visitorsByDay.get(timestamp) ?? 0, visitors))
		companies.set(name, company)
	}

	return [...companies]
		.sort(([, a], [, b]) => b.lastVisit.localeCompare(a.lastVisit))
		.map(([name, { pageviews, lastVisit, pages, visitorsByDay }]) => ({
			name,
			pageviews,
			visitors: [...visitorsByDay.values()].reduce((total, value) => total + value, 0),
			lastVisit: dayFormat.format(new Date(lastVisit)),
			pages: byValue(pages)
		}))
}

export const getAdminDashboard = createServerFn({ method: 'GET' })
	.validator((input: { key?: string }) => ({ key: typeof input.key === 'string' ? input.key : undefined }))
	.handler(async ({ data }) => {
		authorize(data.key)

		const [daily, week, month, paths, refPaths, referrers, countries, devices] = await Promise.all([
			aggregate(['day'], 30),
			// Grouping by environment (production only) is the way to get one row of unique visitors for the whole range
			aggregate(['environment'], 7),
			aggregate(['environment'], 30),
			aggregate(['requestPath'], 30),
			aggregate(['requestPath', 'day'], 30, "startswith(requestPath, '/ref/')"),
			aggregate(['referrerHostname'], 30),
			aggregate(['country'], 30),
			aggregate(['deviceType'], 30)
		])
		const pageviews = (rows: Row[]) => rows.reduce((total, row) => total + row.pageviews, 0)

		return {
			updatedAt: timeFormat.format(new Date()),
			visitors: { week: week[0]?.visitors ?? 0, month: month[0]?.visitors ?? 0 },
			pageviews: { week: pageviews(daily.slice(-7)), month: pageviews(daily) },
			daily: daily.map(row => ({ label: dayFormat.format(new Date(row.timestamp ?? 0)), value: row.pageviews })),
			companies: toCompanies(refPaths),
			// shortcut: one query returns at most 100 /ref/ pages (about 25 companies over 30 days) and the rest fold into Others; split the query by page if this shows up
			companiesCut: refPaths.some(row => row.requestPath === othersBucket && row.pageviews > 0),
			pages: rank(paths, 'requestPath', path => pageLabel(path.replace(/^\/ref\/[^/]+/, '') || '/')),
			referrers: rank(referrers, 'referrerHostname', host => host || 'Directo'),
			countries: rank(countries, 'country', code => (code ? (countryNames.of(code) ?? code) : 'Desconocido')),
			devices: rank(devices, 'deviceType', device => deviceLabels[device] ?? (device || 'Desconocido'))
		}
	})

export type DashboardData = Awaited<ReturnType<typeof getAdminDashboard>>
export type CompanyVisits = DashboardData['companies'][number]
