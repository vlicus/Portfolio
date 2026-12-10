// shortcut: about illustration hidden for now, restore this import with the image block below
// import { aboutImage } from '@/lib/assets'
import { useTranslations } from '@/lib/messages'

export function AboutHero() {
	const { about } = useTranslations()
	const { title, /* illustrationAlt, */ paragraphs, eyebrow } = about

	return (
		<section className='grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14'>
			<div className='space-y-5'>
				<p className='text-sm font-medium uppercase tracking-[0.3em] text-cyan-300'>{eyebrow}</p>
				<h1 className='text-4xl font-semibold tracking-tight text-white sm:text-5xl'>{title}</h1>
				<div aria-hidden className='h-px w-24 bg-linear-to-r from-cyan-300/80 to-transparent' />
			</div>

			<div className='relative isolate overflow-hidden rounded-[1.75rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.04))] px-6 shadow-xl shadow-slate-950/30 backdrop-blur sm:px-8'>
				<div aria-hidden className='absolute inset-x-0 top-0 -z-10 h-20 bg-[linear-gradient(180deg,rgba(34,211,238,0.12),transparent)]' />
				{paragraphs.map((paragraph, index) => (
					<div key={paragraph} className='grid grid-cols-[auto_minmax(0,1fr)] gap-4 border-t border-white/10 py-6 first:border-t-0 sm:gap-6'>
						<span aria-hidden className='font-mono text-sm leading-7 text-cyan-300'>
							{String(index + 1).padStart(2, '0')}
						</span>
						<p className='text-base leading-7 text-stone-300'>{paragraph}</p>
					</div>
				))}
			</div>

			{/* shortcut: about illustration hidden for now, uncomment to bring it back
			<div className='overflow-hidden rounded-4xl border border-white/10 bg-white/5 p-4 shadow-xl shadow-slate-950/30 backdrop-blur'>
				<img alt={illustrationAlt} className='w-full object-contain' decoding='async' loading='lazy' src={aboutImage} />
			</div> */}
		</section>
	)
}
