import type { ReactNode } from 'react'
import '@styles/global.css'
import { HeadContent, Link, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import { Analytics } from '@vercel/analytics/react'
import { AppBackground } from '@components/app-background'
import { SiteFooter } from '@components/site-footer'
import { SiteHeader } from '@components/site-header'
import { I18nProvider, useI18n } from '@lib/i18n'
import { defaultLocale, locales, localeSearch, validateRootSearch } from '@lib/locale'
import { useTranslations } from '@lib/messages'
import { createRootHead, ogLocales, themeColors } from '@lib/metadata'
import { tagWithRef } from '@lib/ref'
import { getTheme } from '@lib/theme'
import { cn } from '@lib/utils'

export const Route = createRootRoute({
	validateSearch: validateRootSearch,
	loader: () => ({ theme: getTheme() }),
	head: ({ match, loaderData }) => {
		const { lang } = match.search
		return createRootHead(lang ?? defaultLocale, loaderData?.theme)
	},
	notFoundComponent: NotFoundPage,
	component: RootComponent
})

function RootComponent() {
	return (
		<I18nProvider>
			<RootDocument>
				<Outlet />
			</RootDocument>
		</I18nProvider>
	)
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
	const { locale } = useI18n()
	const messages = useTranslations()
	const { theme } = Route.useLoaderData()

	return (
		<html lang={locale} className={theme}>
			<head>
				{/* Browsers take the first theme-color that matches, so this one wins over the default in the head when the visitor has no theme cookie and prefers light. The router drops a second meta with the same name, hence it lives here. */}
				<meta content={themeColors[theme ?? 'light']} media='(prefers-color-scheme: light)' name='theme-color' />
				{/* The router also keeps only one meta per property, and every other language needs its own og:locale:alternate */}
				{locales
					.filter(other => other !== locale)
					.map(other => (
						<meta key={other} content={ogLocales[other]} property='og:locale:alternate' />
					))}
				<HeadContent />
			</head>
			<body className='min-h-screen bg-transparent text-stone-100 antialiased'>
				<a
					href='#main-content'
					className='sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:rounded-full focus:bg-cyan-300 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950'>
					{messages.common.skipToContentLabel}
				</a>
				<div className='relative isolate min-h-screen overflow-x-clip'>
					<AppBackground />
					<SiteHeader />
					{children}
					<div className='mx-auto w-full max-w-6xl px-6 pb-28 sm:px-10 lg:pb-20'>
						<SiteFooter />
					</div>
				</div>
				<Scripts />
				<Analytics beforeSend={tagWithRef} />
			</body>
		</html>
	)
}

function NotFoundPage() {
	return (
		<I18nProvider>
			<NotFoundPageContent />
		</I18nProvider>
	)
}

function NotFoundPageContent() {
	const { locale } = useI18n()
	const messages = useTranslations()
	const { nav, notFound } = messages
	const localizedSearch = localeSearch(locale)
	const { eyebrow, title, description, goHomeLabel } = notFound
	const { about, projects } = nav.items
	return (
		<RootDocument>
			<main id='main-content' className='mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-3xl flex-col items-start justify-center gap-6 px-6 py-16'>
				<p className='text-sm font-medium uppercase tracking-[0.3em] text-cyan-300'>{eyebrow}</p>
				<div className='space-y-3'>
					<h1 className='text-4xl font-semibold tracking-tight text-white'>{title}</h1>
					<p className='max-w-xl text-base leading-7 text-stone-300'>{description}</p>
				</div>
				<div className='flex flex-wrap gap-3'>
					{[
						{ to: '/', label: goHomeLabel },
						{ to: '/about', label: about },
						{ to: '/projects', label: projects }
					].map(({ to, label }) => (
						<Link
							key={to}
							className={cn(
								'rounded-full px-5 py-2 text-sm font-semibold transition',
								to === '/' && 'bg-cyan-400 text-stone-950 hover:bg-cyan-300',
								to !== '/' && 'border border-stone-700 text-stone-100 hover:border-stone-500 hover:bg-stone-900'
							)}
							search={localizedSearch}
							to={to}>
							{label}
						</Link>
					))}
				</div>
			</main>
		</RootDocument>
	)
}
