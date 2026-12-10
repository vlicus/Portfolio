import { useEffect, useState, type PointerEvent } from 'react'
import { avatarImage, brandMark } from '@lib/assets'
import { HOME_HERO_TYPING } from '@lib/constants'
import { useTranslations } from '@lib/messages'

export function HomeHero() {
	const { hero } = useTranslations().home
	return (
		<section className='relative isolate grid gap-10 py-4 lg:grid-cols-[minmax(0,1.05fr)_minmax(18rem,0.95fr)] lg:items-center lg:gap-14 '>
			<div aria-hidden className='absolute inset-0 -z-10'>
				<div className='absolute inset-x-0 top-0 h-48 bg-[radial-gradient(circle_at_top,rgba(125,211,252,0.16),transparent_58%)]' />
				<div className='absolute -left-20 -top-8 h-52 w-52 rounded-full bg-cyan-400/16 blur-3xl sm:h-72 sm:w-72' />
				<div className='absolute -right-24 top-1/4 h-52 w-52 rounded-full bg-sky-500/14 blur-3xl sm:h-80 sm:w-80' />
				<div className='absolute -bottom-20 left-1/4 h-40 w-40 rounded-full bg-cyan-200/8 blur-3xl sm:h-64 sm:w-64' />
				<div
					className='absolute inset-0 opacity-30 pointer-events-none'
					style={{
						backgroundImage:
							'repeating-linear-gradient(90deg, rgba(148,163,184,0.07) 0, rgba(148,163,184,0.07) 1px, transparent 1px, transparent 84px), repeating-linear-gradient(0deg, rgba(148,163,184,0.05) 0, rgba(148,163,184,0.05) 1px, transparent 1px, transparent 84px)',
						maskImage: 'radial-gradient(circle at center, black, transparent 84%)'
					}}
				/>
				<div className='absolute  pointer-events-none' />
			</div>

			<div className='space-y-6 sm:space-y-8 ml-2'>
				<div className='space-y-4'>
					<p className='text-sm font-medium uppercase  tracking-[0.3em] text-cyan-300'>{hero.eyebrow}</p>
					<h1 className='max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-5xl'>{hero.title}</h1>
					<p className='max-w-2xl text-base leading-7 text-stone-300'>{hero.description}</p>
				</div>

				<TypedRoleLine key={hero.roles.join('||')} roles={hero.roles} />

				<div className='flex pointer-events-none flex-wrap gap-2 text-[11px] font-medium uppercase tracking-[0.24em] text-stone-400'>
					{hero.traits.map(trait => (
						<span key={trait} className='rounded-full border border-white/10 bg-white/4 px-3 py-1.5 text-stone-300'>
							{trait}
						</span>
					))}
				</div>

				{/* <div className='flex flex-col gap-3 sm:flex-row'>
					<Button asChild size='lg' className='w-full bg-cyan-300 text-slate-950 hover:bg-cyan-200 sm:w-auto'>
						<a href='#about'>
							{hero.primaryCtaLabel}
							<ArrowRight className='size-4' />
						</a>
					</Button>
					<Button asChild size='lg' variant='outline' className='w-full border-white/15 bg-white/5 text-white hover:bg-white/10 hover:text-white sm:w-auto'>
						<a href={portfolioRepoUrl} rel='noopener noreferrer' target='_blank'>
							{hero.secondaryCtaLabel}
						</a>
					</Button>
				</div> */}
			</div>

			<div className='relative mx-auto mt-4 w-full max-w-md gap-4'>
				<div className='absolute inset-0 -z-10 scale-95 rounded-full bg-cyan-400/12 blur-3xl' />
				{/* Brand mark as a watermark: the image is only the mask, so the colour follows the theme */}
				<div
					aria-hidden
					className='absolute -inset-x-16 -inset-y-10 -z-10 bg-cyan-300/10'
					style={{ maskImage: `url(${brandMark})`, maskSize: 'contain', maskRepeat: 'no-repeat', maskPosition: 'center' }}
				/>
				<div className='absolute inset-5 -z-10 rounded-4xl bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.01))]' />
				<div className='absolute -left-3 top-8 hidden h-px w-16 bg-linear-to-r from-cyan-300/0 via-cyan-300/70 to-cyan-300/0 lg:block' />
				<div className='absolute -right-3 bottom-12 hidden h-px w-20 bg-linear-to-r from-cyan-300/0 via-cyan-300/60 to-cyan-300/0 lg:block' />
				<div className='rounded-4xl p-4 sm:p-6'>
					<div
						className='group relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-[1.75rem] border border-cyan-300/20 shadow-xl shadow-slate-950/30 transition duration-300 hover:cursor-none hover:border-cyan-300/50'
						onPointerMove={handlePortraitPointerMove}>
						<img
							alt={hero.portraitAlt}
							className='size-full object-cover transition duration-300 group-hover:contrast-125 group-hover:saturate-50'
							src={avatarImage}
						/>
						<div
							aria-hidden
							className='absolute inset-0 bg-cover bg-center opacity-0 mix-blend-screen filter-[sepia(1)_saturate(6)_hue-rotate(140deg)] motion-safe:group-hover:opacity-70 group-hover:portrait-glitch-a'
							style={{ backgroundImage: `url(${avatarImage})` }}
						/>
						<div
							aria-hidden
							className='absolute inset-0 bg-cover bg-center opacity-0 mix-blend-screen filter-[sepia(1)_saturate(6)_hue-rotate(280deg)] motion-safe:group-hover:opacity-60 group-hover:portrait-glitch-b'
							style={{ backgroundImage: `url(${avatarImage})` }}
						/>
						<div aria-hidden className='absolute inset-0 bg-cyan-400/15 opacity-0 mix-blend-overlay transition duration-300 group-hover:opacity-100' />
						<div
							aria-hidden
							className='absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(2,6,23,0.45)_0,rgba(2,6,23,0.45)_1px,transparent_1px,transparent_3px)] opacity-0 transition duration-300 group-hover:opacity-100'
						/>
						<div
							aria-hidden
							className='absolute inset-x-0 top-0 h-1/4 bg-linear-to-b from-cyan-300/0 via-cyan-300/25 to-cyan-300/0 opacity-0 motion-safe:group-hover:opacity-100 group-hover:portrait-glitch-sweep'
						/>
						<div
							aria-hidden
							className='absolute left-3 top-3 size-6 rounded-tl-lg border-l-2 border-t-2 border-cyan-300 opacity-0 transition duration-300 group-hover:opacity-100'
						/>
						<div
							aria-hidden
							className='absolute bottom-3 right-3 size-6 rounded-br-lg border-b-2 border-r-2 border-cyan-300 opacity-0 transition duration-300 group-hover:opacity-100'
						/>
						<div
							aria-hidden
							className='pointer-events-none absolute left-0 top-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100'
							style={{ transform: 'translate(var(--pointer-x, 0), var(--pointer-y, 0))' }}>
							<div className='relative size-16 -translate-1/2'>
								<div className='absolute inset-0 rounded-full border border-dashed border-cyan-300/70 motion-safe:animate-[spin_8s_linear_infinite]' />
								<div className='absolute inset-3 rounded-full border border-cyan-200 shadow-[0_0_18px_rgba(103,232,249,0.55)]' />
								<div className='absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-linear-to-b from-cyan-200/0 via-cyan-200/70 to-cyan-200/0' />
								<div className='absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-linear-to-r from-cyan-200/0 via-cyan-200/70 to-cyan-200/0' />
								<div className='absolute left-1/2 top-1/2 size-1 -translate-1/2 rounded-full bg-cyan-100' />
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

// Writes the pointer position straight to CSS variables so the reticle follows it without re-rendering.
function handlePortraitPointerMove(event: PointerEvent<HTMLDivElement>) {
	const target = event.currentTarget
	const bounds = target.getBoundingClientRect()

	target.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`)
	target.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`)
}

function useTypedRole(roles: readonly string[]) {
	const [roleIndex, setRoleIndex] = useState(0)
	const [visibleText, setVisibleText] = useState('')
	const [isDeleting, setIsDeleting] = useState(false)

	useEffect(() => {
		const currentRole = roles[roleIndex]

		if (!currentRole) {
			return
		}

		const timeout = window.setTimeout(
			() => {
				if (!isDeleting && visibleText.length < currentRole.length) {
					setVisibleText(currentRole.slice(0, visibleText.length + 1))
					return
				}

				if (isDeleting && visibleText.length > 0) {
					setVisibleText(currentRole.slice(0, visibleText.length - 1))
					return
				}

				if (!isDeleting) {
					setIsDeleting(true)
					return
				}

				setIsDeleting(false)
				setRoleIndex(index => (index + 1) % roles.length)
			},
			getTypingDelay(isDeleting, visibleText.length, currentRole.length)
		)

		return () => window.clearTimeout(timeout)
	}, [isDeleting, roleIndex, roles, visibleText])

	return visibleText
}

function getTypingDelay(isDeleting: boolean, visibleLength: number, roleLength: number) {
	if (!isDeleting && visibleLength === roleLength) {
		return HOME_HERO_TYPING.roleHoldDelayMs
	}

	if (isDeleting && visibleLength === 0) {
		return HOME_HERO_TYPING.roleSwitchDelayMs
	}

	return isDeleting ? HOME_HERO_TYPING.deletingDelayMs : HOME_HERO_TYPING.typingDelayMs
}

function TypedRoleLine({ roles }: { roles: readonly string[] }) {
	const typedRole = useTypedRole(roles)

	return (
		<div className='min-h-12'>
			<div className='inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-stone-100 backdrop-blur'>
				<span aria-live='polite' className='truncate font-medium text-white'>
					{typedRole}
				</span>
				<span aria-hidden className='h-4 w-px shrink-0 animate-pulse bg-cyan-300/80' />
			</div>
		</div>
	)
}
