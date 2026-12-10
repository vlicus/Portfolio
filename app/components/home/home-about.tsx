import { useTranslations } from '@/lib/messages'
import { socialLinks } from '@/lib/site'

export function HomeAbout() {
	const { footer, externalProfileLabel, homeAbout } = useTranslations().site
	return (
		<section id='about' className='space-y-5'>
			<p className='text-sm font-medium uppercase tracking-[0.3em] text-cyan-300'>{homeAbout.eyebrow}</p>
			<h2 className='text-3xl font-semibold tracking-tight text-white sm:text-4xl'>{homeAbout.title}</h2>
			<div className='space-y-4 text-base leading-7 text-stone-300'>
				{homeAbout.paragraphs.map(paragraph => (
					<p key={paragraph}>{paragraph}</p>
				))}
			</div>

			<div className='flex flex-wrap gap-3'>
				{socialLinks.map(({ label, href, icon: Icon }) => (
					<a
						key={label}
						aria-label={`${label} ${externalProfileLabel} (${footer.externalProfileSuffix})`}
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
