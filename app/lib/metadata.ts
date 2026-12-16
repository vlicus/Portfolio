import { localizePath, type Locale } from '@lib/locale'
import { avatarImage } from '@lib/assets'
import { getFaviconHref } from '@lib/brand'
import { getMessages } from '@lib/messages'
import { coreStack, name, siteUrl, socialLinks } from '@lib/site'
import type { Theme } from '@lib/theme'

export type PageKey = 'home' | 'about' | 'projects'

export function getRootMetadata(locale: Locale) {
	const metadata = getMessages(locale).metadata

	return {
		...metadata,
		ogImageUrl: `${siteUrl}/og-image.png`
	}
}

export function getPageMetadata(locale: Locale) {
	return getMessages(locale).metadata.pages
}

const pageKeyByPath: Partial<Record<string, PageKey>> = {
	'/about': 'about',
	'/projects': 'projects'
}

export function getPageMetadataByPath(locale: Locale, path: string) {
	const meta = getPageMetadata(locale)
	const key = pageKeyByPath[path] ?? 'home'
	return meta[key]
}

// The --background of each theme, for the browser chrome around the page
export const themeColors = { dark: '#0d1014', light: '#ffffff' }

// Open Graph wants language_TERRITORY
export const ogLocales: Record<Locale, string> = { en: 'en_US', ca: 'ca_ES', es: 'es_ES' }

export function createRootHead(locale: Locale, theme?: Theme) {
	const rootMeta = getRootMetadata(locale)
	// The first role the home hero types is the job title
	const jobTitle = getMessages(locale).home.hero.roles[0]

	return {
		meta: [
			{ charSet: 'utf-8' },
			{ name: 'viewport', content: 'width=device-width, initial-scale=1' },
			{ name: 'theme-color', content: themeColors[theme ?? 'dark'] },
			{ title: rootMeta.siteTitle },
			{ name: 'keywords', content: rootMeta.siteKeywords },
			{ name: 'author', content: name },
			{ property: 'og:type', content: 'website' },
			{ property: 'og:site_name', content: rootMeta.siteTitle },
			{ property: 'og:image', content: rootMeta.ogImageUrl },
			{ property: 'og:image:alt', content: rootMeta.ogImageAlt },
			{ property: 'og:image:type', content: 'image/png' },
			{ property: 'og:image:width', content: '1200' },
			{ property: 'og:image:height', content: '630' },
			{ property: 'og:locale', content: ogLocales[locale] },
			{ name: 'twitter:card', content: 'summary_large_image' },
			{ name: 'twitter:image', content: rootMeta.ogImageUrl },
			{
				'script:ld+json': {
					'@context': 'https://schema.org',
					'@graph': [
						{
							'@type': 'WebSite',
							'@id': `${siteUrl}/#website`,
							url: siteUrl,
							name: rootMeta.siteTitle,
							inLanguage: locale,
							publisher: { '@id': `${siteUrl}/#person` }
						},
						{
							'@type': 'Person',
							'@id': `${siteUrl}/#person`,
							name,
							url: siteUrl,
							jobTitle,
							image: new URL(avatarImage, siteUrl).href,
							sameAs: socialLinks.map(({ href }) => href),
							knowsAbout: [...coreStack]
						}
					]
				}
			}
		],
		links: [
			// Browsers that support SVG icons take the themed one; Safari falls back to the .ico
			{ rel: 'icon', href: '/favicon.ico', sizes: '32x32' },
			{ rel: 'icon', href: getFaviconHref(theme), type: 'image/svg+xml' },
			{ rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
			{ rel: 'manifest', href: '/manifest.json' }
		]
	}
}

export function createPageHead(locale: Locale, path: string, pageKey: PageKey) {
	const rootMeta = getRootMetadata(locale)
	const pageMeta = getPageMetadata(locale)[pageKey]
	const pageTitle = pageMeta.title === rootMeta.siteTitle ? pageMeta.title : `${pageMeta.title} | ${rootMeta.siteTitle}`
	const pageUrl = new URL(localizePath(path, locale, ''), siteUrl).toString()

	return {
		meta: [
			{ title: pageTitle },
			{ name: 'description', content: pageMeta.description },
			{ property: 'og:title', content: pageTitle },
			{ property: 'og:description', content: pageMeta.description },
			{ property: 'og:url', content: pageUrl },
			{ name: 'twitter:title', content: pageTitle },
			{ name: 'twitter:description', content: pageMeta.description }
		],
		links: [{ rel: 'canonical', href: pageUrl }]
	}
}
