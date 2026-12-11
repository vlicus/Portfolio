import { ArrowUpRight, Code2 } from 'lucide-react'

import Render from '@components/ui/render'
import type { ProjectItem } from '@lib/projects'

type ProjectCardProps = Readonly<{
	project: ProjectItem
	number: string
	labels: {
		source: string
		liveDemo: string
		sourceAriaSuffix: string
		liveDemoAriaSuffix: string
		role: string
	}
}>

export function ProjectCard(context: ProjectCardProps) {
	const { title, description, role, stack, github, image, demo } = context.project
	const { labels, number } = context

	return (
		<article className='app-panel group relative flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:shadow-2xl hover:shadow-slate-950/50'>
			<div className='relative isolate h-48 overflow-hidden border-b border-cyan-300/10 sm:h-64'>
				<div
					aria-hidden
					className='absolute inset-0 -z-10 opacity-15'
					style={{
						backgroundImage:
							'linear-gradient(90deg, var(--color-cyan-300) 1px, transparent 1px), linear-gradient(0deg, var(--color-cyan-300) 1px, transparent 1px)',
						backgroundSize: '26px 26px',
						maskImage: 'radial-gradient(circle at center, black, transparent 75%)'
					}}
				/>
				<div aria-hidden className='absolute left-1/2 top-1/2 -z-10 size-56 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300/15 blur-3xl' />
				{/* The mockups are square with empty margins: sized by height and centred on the laptop so it fills the stage at any card width */}
				<img
					alt={title}
					className='absolute left-1/2 top-1/2 h-[162%] w-auto max-w-none -translate-x-1/2 translate-y-[-47%] transition duration-500 group-hover:scale-[1.04]'
					decoding='async'
					loading='lazy'
					src={image}
				/>
				<div
					aria-hidden
					className='absolute left-3 top-3 size-6 rounded-tl-lg border-l-2 border-t-2 border-cyan-300 opacity-0 transition duration-300 group-hover:opacity-100'
				/>
				<div
					aria-hidden
					className='absolute bottom-3 right-3 size-6 rounded-br-lg border-b-2 border-r-2 border-cyan-300 opacity-0 transition duration-300 group-hover:opacity-100'
				/>
			</div>
			<div className='flex flex-1 flex-col gap-5 p-6 sm:p-8'>
				<div className='space-y-3'>
					<div className='flex items-baseline gap-4'>
						<span aria-hidden className='font-mono text-sm text-cyan-300/50 transition-colors group-hover:text-cyan-300'>
							{number}
						</span>
						<h2 className='text-xl font-semibold text-white sm:text-2xl'>{title}</h2>
					</div>
					<p className='text-base leading-7 text-stone-300'>{description}</p>
				</div>
				<div className='border-l border-cyan-300/30 pl-4'>
					<p className='font-mono text-xs uppercase tracking-[0.2em] text-cyan-300'>{labels.role}</p>
					<p className='mt-1 text-sm leading-6 text-stone-200'>{role}</p>
				</div>
				<ul className='flex flex-wrap gap-2'>
					{stack.map(item => (
						<li key={item} className='rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs text-stone-200 light:bg-black/5'>
							{item}
						</li>
					))}
				</ul>
				<div className='mt-auto flex flex-wrap gap-2'>
					<a
						aria-label={`${title} ${labels.sourceAriaSuffix}`}
						className='inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-stone-100 transition hover:border-cyan-300/40 hover:bg-cyan-300/10 hover:text-cyan-100'
						href={github}
						rel='noopener noreferrer'
						target='_blank'>
						<Code2 className='size-4' />
						{labels.source}
					</a>
					<Render value={demo}>
						<Render.If>
							<a
								aria-label={`${title} ${labels.liveDemoAriaSuffix}`}
								className='inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-50 transition hover:border-cyan-300/50 hover:bg-cyan-300/20 hover:text-white'
								href={demo}
								rel='noopener noreferrer'
								target='_blank'>
								<ArrowUpRight className='size-4' />
								{labels.liveDemo}
							</a>
						</Render.If>
					</Render>
				</div>
			</div>
		</article>
	)
}
