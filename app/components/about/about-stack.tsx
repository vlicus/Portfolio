import { ArrowUpRight } from 'lucide-react'

import { useTranslations } from '@lib/messages'
import { aiTools, coreStack, experienceStack, portfolioRepoUrl, toolStack } from '@lib/site'
import { cn } from '@lib/utils'

type PillListProps = {
	items: readonly string[]
	tone: 'accent' | 'muted'
}

function PillList(context: PillListProps) {
	const { items, tone } = context

	return (
		<ul className='mt-5 flex flex-wrap gap-3'>
			{items.map(item => (
				<li
					key={item}
					className={cn(
						tone === 'accent' && 'rounded-full pointer-events-none border border-cyan-300/15 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-50',
						tone === 'muted' && 'rounded-full pointer-events-none border border-white/10 bg-black/20 light:bg-black/5 px-4 py-2 text-sm text-stone-200'
					)}>
					{item}
				</li>
			))}
		</ul>
	)
}

const aiLinks = [
	{ labelKey: 'rulesLinkLabel', href: `${portfolioRepoUrl}/blob/main/CLAUDE.md` },
	{ labelKey: 'skillsLinkLabel', href: `${portfolioRepoUrl}/tree/main/.claude/skills` }
] as const

export function AboutStack() {
	const { about, common } = useTranslations()
	const { experience, stack, tools, ai } = about

	return (
		<section className='grid gap-6 lg:grid-cols-2'>
			<div className='app-panel relative isolate overflow-hidden p-6 lg:col-span-2'>
				<div aria-hidden className='absolute -right-24 -top-24 -z-10 size-64 rounded-full bg-cyan-300/10 blur-3xl' />
				<p className='text-sm font-medium uppercase tracking-[0.3em] text-cyan-300'>{experience.eyebrow}</p>
				<div className='mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1'>
					<h2 className='text-2xl font-semibold text-white'>{experience.title}</h2>
					<p className='font-mono text-sm text-cyan-300/70'>{experience.period}</p>
				</div>
				<p className='mt-3 max-w-3xl text-base leading-7 text-stone-300'>{experience.description}</p>
				<ul className='mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2'>
					{experience.highlights.map(highlight => (
						<li key={highlight} className='border-l border-cyan-300/30 pl-4 text-sm leading-6 text-stone-200'>
							{highlight}
						</li>
					))}
				</ul>
				<PillList items={experienceStack} tone='muted' />
			</div>

			<div className='app-panel relative isolate overflow-hidden p-6'>
				<div
					aria-hidden
					className='absolute inset-0 -z-10 opacity-15'
					style={{
						backgroundImage:
							'linear-gradient(90deg, var(--color-cyan-300) 1px, transparent 1px), linear-gradient(0deg, var(--color-cyan-300) 1px, transparent 1px)',
						backgroundSize: '26px 26px',
						maskImage: 'radial-gradient(circle at top right, black, transparent 70%)'
					}}
				/>
				<h2 className='text-2xl font-semibold text-white'>{stack.title}</h2>
				<PillList items={coreStack} tone='accent' />
			</div>

			<div className='rounded-[1.75rem] border border-sky-300/20 bg-slate-950/25 p-6 backdrop-blur'>
				<h2 className='text-2xl font-semibold text-white'>{tools.title}</h2>
				<PillList items={toolStack} tone='muted' />
			</div>

			<div className='app-panel relative isolate overflow-hidden p-6 lg:col-span-2'>
				<div
					aria-hidden
					className='absolute inset-0 -z-10 opacity-5'
					style={{ backgroundImage: 'repeating-linear-gradient(0deg, var(--color-cyan-300) 0, var(--color-cyan-300) 1px, transparent 1px, transparent 4px)' }}
				/>
				<div aria-hidden className='absolute inset-y-6 left-0 w-px bg-linear-to-b from-cyan-300/0 via-cyan-300/70 to-cyan-300/0' />
				<h2 className='text-2xl font-semibold text-white'>{ai.title}</h2>
				<p className='mt-3 text-base leading-7 text-stone-300'>{ai.description}</p>
				<PillList items={aiTools} tone='accent' />
				<ul className='mt-6 grid gap-3 sm:grid-cols-2'>
					{ai.practices.map(practice => (
						<li key={practice} className='rounded-2xl border border-white/10 bg-black/20 light:bg-black/5 px-4 py-3 text-sm leading-6 text-stone-200'>
							{practice}
						</li>
					))}
				</ul>
				<div className='mt-6 flex flex-wrap items-center gap-3'>
					<p className='text-sm text-stone-300'>{ai.proof}</p>
					{aiLinks.map(link => (
						<a
							key={link.href}
							aria-label={`${ai[link.labelKey]} (${common.newTabSuffix})`}
							className='inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-stone-100 transition hover:border-cyan-300/40 hover:bg-cyan-300/10 hover:text-cyan-100'
							href={link.href}
							rel='noopener noreferrer'
							target='_blank'>
							<ArrowUpRight className='size-4' />
							{ai[link.labelKey]}
						</a>
					))}
				</div>
			</div>
		</section>
	)
}
