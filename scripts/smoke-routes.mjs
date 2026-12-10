// Calls the built server directly (no port, no child process) and checks every route's status, title and description in every locale.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

import server from '../dist/server/server.js'

const locales = ['en', 'ca', 'es']

const routePageKeys = {
	'/': 'home',
	'/about': 'about',
	'/project': 'projects',
	'/resume': 'resume'
}

for (const locale of locales) {
	const { metadata } = JSON.parse(readFileSync(new URL(`../app/messages/${locale}.json`, import.meta.url), 'utf-8'))
	const query = locale === 'en' ? '' : `?lang=${locale}`

	for (const [route, key] of Object.entries(routePageKeys)) {
		const page = metadata.pages[key]
		const title = page.title === metadata.siteTitle ? page.title : `${page.title} | ${metadata.siteTitle}`

		test(`${route}${query}`, async () => {
			const response = await server.fetch(new Request(`http://localhost${route}${query}`))
			const html = await response.text()

			assert.equal(response.status, 200)
			assert.ok(html.includes(`<title>${title}</title>`), `missing title: ${title}`)
			assert.ok(html.includes(`content="${page.description}"`), `missing description: ${page.description}`)
		})
	}
}
