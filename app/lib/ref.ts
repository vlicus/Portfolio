import type { BeforeSendEvent } from '@vercel/analytics/react'

const storageKey = 'ref'

// "Mercado Libre", "mercado-libre" and "Mercádo  Libre!" all become "mercado-libre"
export function normalizeRef(value: string): string {
	return value
		.normalize('NFD')
		.replace(/\p{Diacritic}/gu, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.slice(0, 40)
		.replace(/^-|-$/g, '')
}

function sessionRef(fromUrl: string): string | null {
	try {
		if (fromUrl) sessionStorage.setItem(storageKey, fromUrl)
		return sessionStorage.getItem(storageKey)
	} catch {
		// Storage blocked (cookies disabled): only the page that carried ?ref= gets tagged
		return fromUrl || null
	}
}

// Internal links rebuild the search, so ?ref= only survives the first page: the session keeps it for the rest of the visit
export function tagWithRef(event: BeforeSendEvent): BeforeSendEvent | null {
	const url = new URL(event.url)
	// The private panel is not a visit, and the first URL it opens carries the key
	if (url.pathname.startsWith('/admin')) return null
	const ref = sessionRef(normalizeRef(url.searchParams.get('ref') ?? ''))
	url.searchParams.delete('ref')
	if (ref) url.pathname = `/ref/${ref}${url.pathname === '/' ? '' : url.pathname}`
	return { ...event, url: url.toString() }
}
