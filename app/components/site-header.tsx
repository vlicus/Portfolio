import { useEffect, useRef, useState } from 'react'
import { Code2, Download, FolderKanban, Home, Languages, Moon, Sun, User } from 'lucide-react'
import { Link, useLoaderData, useRouter, useRouterState } from '@tanstack/react-router'
import { BrandMark } from '@components/brand-mark'
import { Button } from '@components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@components/ui/tooltip'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@components/ui/select'
import { cvImage } from '@lib/assets'
import { SITE_HEADER_HIDE_OFFSET_PX, SITE_HEADER_SCROLL_OFFSET_PX, SITE_NAV_ITEMS } from '@lib/constants'
import { useI18n } from '@lib/i18n'
import { localeSearch, normalizeLocale } from '@lib/locale'
import { useTranslations } from '@lib/messages'
import { name, portfolioRepoUrl, resumeUrl } from '@lib/site'
import { cn } from '@lib/utils'

const navIcons = {
	home: Home,
	about: User,
	projects: FolderKanban
} as const

export function SiteHeader() {
	const { locale, localeOptions, setLocale } = useI18n()
	const messages = useTranslations()
	const { pathname } = useRouterState({
		select: state => ({
			pathname: state.location.pathname
		})
	})
	const basePath = pathname
	const localizedSearch = localeSearch(locale)
	const { common, nav } = messages
	const navigationItems = SITE_NAV_ITEMS.map(item => ({
		...item,
		label: nav.items[item.labelKey],
		icon: navIcons[item.labelKey]
	}))
	const { languageLabel, mobileLabel, primaryLabel, resumeLabel, resumeShortLabel, sourceLabel, themeLabel } = nav
	const { theme } = useLoaderData({ from: '__root__' })
	const router = useRouter()
	const [isScrolled, setIsScrolled] = useState(false)
	const [isHidden, setIsHidden] = useState(false)
	const lastScrollY = useRef(0)

	useEffect(() => {
		const handleScroll = () => {
			const scrollY = window.scrollY

			setIsScrolled(scrollY >= SITE_HEADER_SCROLL_OFFSET_PX)
			setIsHidden(scrollY > lastScrollY.current && scrollY > SITE_HEADER_HIDE_OFFSET_PX)
			lastScrollY.current = scrollY
		}

		handleScroll()
		window.addEventListener('scroll', handleScroll, { passive: true })

		return () => window.removeEventListener('scroll', handleScroll)
	}, [])

	function handleLocaleChange(value: string) {
		setLocale(normalizeLocale(value))
	}

	function toggleTheme() {
		// Without a cookie the theme follows the browser, so that is what the first click flips
		const isLight = theme ? theme === 'light' : window.matchMedia('(prefers-color-scheme: light)').matches

		document.cookie = `theme=${isLight ? 'dark' : 'light'}; path=/; max-age=31536000; samesite=lax`
		void router.invalidate()
	}

	const triggerLabel = localeOptions.find(option => option.value === locale)?.shortLabel ?? locale.toUpperCase()

	// Rendered twice: inside the main pill on mobile and in its own pill from md up
	const utilities = (
		<>
			<div className='inline-flex items-center gap-2 rounded-full px-3 py-2 text-stone-100 transition duration-200 hover:bg-cyan-300/10'>
				<Languages className='size-4 shrink-0 text-stone-300' />
				<Select onValueChange={handleLocaleChange} value={locale}>
					<SelectTrigger
						aria-label={languageLabel}
						className='relative h-auto min-w-11 justify-end gap-1 border-0 bg-transparent px-0 py-0 text-xs font-semibold uppercase tracking-[0.2em] shadow-none hover:bg-transparent focus-visible:border-transparent focus-visible:ring-0 data-[state=open]:bg-transparent'>
						<SelectValue>{triggerLabel}</SelectValue>
					</SelectTrigger>
					<SelectContent align='center' side='bottom'>
						{localeOptions.map(({ value, shortLabel }) => (
							<SelectItem key={value} value={value}>
								{shortLabel}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			</div>
			<Button
				aria-label={themeLabel}
				className='rounded-full cursor-pointer border-cyan-300/15 bg-white/5 text-white hover:bg-white/10 hover:text-white'
				onClick={toggleTheme}
				size='icon'
				variant='outline'>
				<Sun className='hidden size-4 light:block' />
				<Moon className='size-4 light:hidden' />
			</Button>
			<Button asChild size='sm' variant='outline' className='border-cyan-300/15 bg-white/5 text-white hover:bg-white/10 hover:text-white'>
				<a href={portfolioRepoUrl} rel='noopener noreferrer' target='_blank'>
					<Code2 className='size-4' />
					<span className='max-xl:sr-only'>{sourceLabel}</span>
				</a>
			</Button>
		</>
	)

	const pillClassName = cn(
		'rounded-3xl border border-cyan-300/12 bg-slate-950/55 shadow-lg shadow-black/20 backdrop-blur transition',
		isScrolled && 'bg-slate-950/85 shadow-2xl shadow-cyan-950/10'
	)

	return (
		<>
			<header
				className={cn(
					// Keyboard focus brings the bar back while it is scrolled away; focus left behind by a mouse click must not, or it never hides again
					'sticky top-0 z-50 px-3 pt-3 transition duration-300 has-focus-visible:translate-y-0 motion-reduce:transition-none sm:px-6 sm:pt-4 lg:px-10',
					isHidden && '-translate-y-full'
				)}>
				{/* From lg up the padding and width match Page, so the pills line up with the content edges */}
				<div className='mx-auto w-full max-w-6xl lg:flex lg:max-w-268 lg:justify-between lg:gap-3'>
					<div className={cn(pillClassName, 'relative flex flex-col px-3 py-2.5 sm:px-6 sm:py-3')}>
						<div
							aria-hidden
							className={cn(
								'absolute inset-x-8 bottom-0 h-px bg-linear-to-r from-cyan-300/0 via-cyan-300/50 to-cyan-300/0 opacity-0 transition',
								isScrolled && 'opacity-100'
							)}
						/>
						<div className='flex items-center justify-between gap-4 lg:gap-6'>
							<div className='flex min-w-0 items-center gap-2'>
								<Link className='flex min-w-0 items-center gap-2.5 text-base font-semibold tracking-tight text-white' search={localizedSearch} to='/'>
									<BrandMark className='h-5 w-auto shrink-0 text-cyan-300' />
									<span className='truncate'>{name}</span>
								</Link>
								{/* Outside the link: it is a label, not something to click */}
								<span aria-hidden className='hidden cursor-default text-cyan-300/70 sm:inline'>
									/
								</span>
								<span className='hidden font-mono text-xs cursor-default lowercase text-stone-400 sm:inline'>{common.siteLabel}</span>
							</div>

							<nav aria-label={primaryLabel} className='hidden items-center gap-2 lg:flex'>
								{navigationItems.map(({ basePath: itemBasePath, label, icon: Icon }) => {
									const isActive = basePath === itemBasePath

									return (
										<Link
											aria-current={isActive ? 'page' : undefined}
											key={itemBasePath}
											className={cn(
												'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition duration-200',
												isActive && 'border-cyan-300/40 bg-cyan-300/10 text-cyan-100',
												!isActive && 'border-transparent text-stone-200 hover:-translate-y-0.5 hover:border-cyan-300/20 hover:bg-cyan-300/10 hover:text-white'
											)}
											search={localizedSearch}
											to={itemBasePath}>
											<Icon className='size-4' />
											{label}
										</Link>
									)
								})}
							</nav>

							<div className='flex shrink-0 items-center gap-1 lg:hidden'>{utilities}</div>
						</div>
					</div>

					<Tooltip delayDuration={150}>
						<TooltipTrigger asChild>
							<a
								aria-label={resumeLabel}
								className={cn(
									pillClassName,
									'hidden size-11 shrink-0 items-center justify-center self-center rounded-full text-cyan-200 hover:-translate-y-0.5 hover:border-cyan-300/40 hover:text-cyan-100 lg:flex'
								)}
								href={resumeUrl}>
								<Download className='size-4' />
							</a>
						</TooltipTrigger>
						<TooltipContent className='w-56 rounded-2xl border-cyan-300/20 p-1.5'>
							{/* Decorative: the link is already named by its aria-label */}
							<img alt='' className='aspect-210/297 w-full rounded-xl bg-white object-contain' src={cvImage} />
						</TooltipContent>
					</Tooltip>

					<div className={cn(pillClassName, 'hidden items-center gap-2 px-3 py-2 lg:flex')}>{utilities}</div>
				</div>
			</header>

			{/* Outside the header so it stays put while the header slides away */}
			<nav
				aria-label={mobileLabel}
				className={cn(
					pillClassName,
					'fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 z-50 flex max-w-[calc(100%-1.5rem)] -translate-x-1/2 gap-1 bg-slate-950/85 p-1.5 lg:hidden'
				)}>
				{navigationItems.map(({ basePath: itemBasePath, label, icon: Icon }) => {
					const isActive = basePath === itemBasePath

					return (
						<Link
							aria-current={isActive ? 'page' : undefined}
							key={itemBasePath}
							className={cn(
								'flex min-w-16 flex-col items-center gap-1 rounded-2xl border px-3 py-2 text-[0.6875rem] font-medium whitespace-nowrap transition duration-200',
								isActive && 'border-cyan-300/40 bg-cyan-300/10 text-cyan-100',
								!isActive && 'border-transparent text-stone-300 hover:bg-cyan-300/10 hover:text-white'
							)}
							search={localizedSearch}
							to={itemBasePath}>
							<Icon className='size-5' />
							{label}
						</Link>
					)
				})}
				{/* Short visible label: the full one does not fit beside the nav links on a 320 px screen */}
				<a
					aria-label={resumeLabel}
					className='flex min-w-16 flex-col items-center gap-1 rounded-2xl border border-transparent px-3 py-2 text-[0.6875rem] font-medium whitespace-nowrap text-stone-300 transition duration-200 hover:bg-cyan-300/10 hover:text-white'
					href={resumeUrl}>
					<Download className='size-5' />
					{resumeShortLabel}
				</a>
			</nav>
		</>
	)
}
