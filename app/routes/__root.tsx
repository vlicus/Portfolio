import type { ReactNode } from 'react'
import '@styles/global.css'
import { HeadContent, Link, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'

import { AppBackground } from '@components/app-background'
import { SiteFooter } from '@components/site-footer'
import { SiteHeader } from '@components/site-header'
import { I18nProvider, useI18n } from '@lib/i18n'
import { defaultLocale, localeSearch, validateRootSearch } from '@lib/locale'
import { useTranslations } from '@lib/messages'
import { createRootHead } from '@lib/metadata'
import { getTheme } from '@lib/theme'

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
						{ to: '/project', label: projects }
					].map(link => (
						<Link
							key={link.to}
							className={
								link.to === '/'
									? 'rounded-full bg-cyan-400 px-5 py-2 text-sm font-semibold text-stone-950 transition hover:bg-cyan-300'
									: 'rounded-full border border-stone-700 px-5 py-2 text-sm font-semibold text-stone-100 transition hover:border-stone-500 hover:bg-stone-900'
							}
							search={localizedSearch}
							to={link.to}>
							{link.label}
						</Link>
					))}
				</div>
			</main>
		</RootDocument>
	)
}
