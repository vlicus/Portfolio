import { ArrowUpRight } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { useI18n } from '@lib/i18n'
import { localeSearch } from '@lib/locale'
import { useTranslations } from '@lib/messages'
import { socialLinks } from '@lib/site'

export function HomeAbout() {
	const { locale } = useI18n()
	const { common, home, projects } = useTranslations()
	const { eyebrow, title, period, description } = projects.experience
	return (
		<section id='about' className='space-y-5'>
			<p className='text-sm font-medium uppercase tracking-[0.3em] text-cyan-300'>{eyebrow}</p>
			<div className='flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1'>
				<h2 className='text-3xl font-semibold tracking-tight text-white sm:text-4xl'>{title}</h2>
				<p className='font-mono text-sm text-cyan-300/70 light:text-cyan-300'>{period}</p>
			</div>
			<p className='max-w-3xl text-base leading-7 text-stone-300'>{description}</p>

			<div className='flex flex-wrap gap-3'>
				<Link
					className='inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-50 transition hover:border-cyan-300/50 hover:bg-cyan-300/20 hover:text-white'
					search={localeSearch(locale)}
					to='/projects'>
					<ArrowUpRight className='size-4' />
					{home.about.caseLinkLabel}
				</Link>
				{socialLinks.map(({ label, href, icon: Icon }) => (
					<a
						key={label}
						aria-label={`${label} ${common.profileLabel} (${common.newTabSuffix})`}
						className='inline-flex items-center gap-2 rounded-full border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.08),rgba(255,255,255,0.04))] px-4 py-2 text-sm font-medium text-stone-100 shadow-lg shadow-slate-950/10 transition hover:border-cyan-300/40 hover:bg-cyan-300/10 hover:text-cyan-100'
						href={href}
						rel='noopener noreferrer'
						target='_blank'>
						<Icon className='size-4' />
						{label}
					</a>
				))}
			</div>
		</section>
	)
}
