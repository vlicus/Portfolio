// Starts the built Nitro server in this process and checks every route's status, title and description in every locale.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { after, test } from 'node:test'

const origin = 'http://localhost:4317'

// The Node build listens as soon as it is imported; it reads the port from the environment
process.env.PORT = new URL(origin).port
await import('../.output/server/index.mjs')
// Nothing else closes the server, so the run would never end
after(() => setImmediate(() => process.exit()))

const locales = ['en', 'ca', 'es']

const routePageKeys = {
	'/': 'home',
	'/about': 'about',
	'/projects': 'projects'
}

for (const locale of locales) {
	const { metadata } = JSON.parse(readFileSync(new URL(`../app/messages/${locale}.json`, import.meta.url), 'utf-8'))
	const query = locale === 'en' ? '' : `?lang=${locale}`

	for (const [route, key] of Object.entries(routePageKeys)) {
		const page = metadata.pages[key]
		const title = page.title === metadata.siteTitle ? page.title : `${page.title} | ${metadata.siteTitle}`

		test(`${route}${query}`, async () => {
			const response = await fetch(`${origin}${route}${query}`, { signal: AbortSignal.timeout(10_000) })
			const html = await response.text()

			assert.equal(response.status, 200)
			assert.ok(html.includes(`<title>${title}</title>`), `missing title: ${title}`)
			assert.ok(html.includes(`content="${page.description}"`), `missing description: ${page.description}`)
		})
	}
}

// Paths that used to be pages: they must keep answering, with the language carried over
const redirects = { '/project': '/projects', '/resume': '/' }

for (const [from, to] of Object.entries(redirects)) {
	test(`${from} redirects to ${to} and keeps the language`, async () => {
		const response = await fetch(`${origin}${from}?lang=es`, { redirect: 'manual', signal: AbortSignal.timeout(10_000) })

		assert.equal(response.status, 301)
		assert.equal(new URL(response.headers.get('location'), origin).href, `${origin}${to}?lang=es`)
	})
}

test('every URL in the sitemap answers', async () => {
	const sitemap = readFileSync(new URL('../public/sitemap.xml', import.meta.url), 'utf-8')
	const paths = [...sitemap.matchAll(/<loc>(.+?)<\/loc>/g)].map(([, loc]) => new URL(loc)).map(url => url.pathname + url.search)

	assert.equal(paths.length, locales.length * Object.keys(routePageKeys).length)

	for (const path of paths) {
		const response = await fetch(`${origin}${path}`, { redirect: 'manual', signal: AbortSignal.timeout(10_000) })

		assert.equal(response.status, 200, path)
	}
})
