import { ArrowUpRight, Code2 } from 'lucide-react'

import Render from '@/components/ui/render'
import type { ProjectItem } from '@/lib/projects'

type ProjectCardProps = Readonly<{
	project: ProjectItem
	labels: {
		source: string
		liveDemo: string
		sourceAriaSuffix: string
		liveDemoAriaSuffix: string
	}
}>

export function ProjectCard(context: ProjectCardProps) {
	const { title, description, github, image, demo } = context.project
	const { labels } = context

	return (
		<article className='app-panel group relative flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-cyan-300/40 hover:shadow-2xl hover:shadow-slate-950/50'>
			<div className='relative overflow-hidden'>
				<img
					alt={title}
					className='pt-5 aspect-16/10 w-full object-cover transition duration-500 group-hover:scale-[1.04]'
					decoding='async'
					loading='lazy'
					src={image}
				/>
				<div className='absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-slate-950/70 to-transparent' />
				<div className='absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),transparent_35%,transparent_70%,rgba(255,255,255,0.04))]' />
				<div
					aria-hidden
					className='absolute left-3 top-3 size-6 rounded-tl-lg border-l-2 border-t-2 border-cyan-300 opacity-0 transition duration-300 group-hover:opacity-100'
				/>
				<div
					aria-hidden
					className='absolute bottom-3 right-3 size-6 rounded-br-lg border-b-2 border-r-2 border-cyan-300 opacity-0 transition duration-300 group-hover:opacity-100'
				/>
			</div>
			<div className='flex flex-1 flex-col gap-4 p-5 sm:p-6'>
				<div aria-hidden className='h-px w-14 bg-linear-to-r from-cyan-300/70 to-transparent' />
				<div className='space-y-2'>
					<h2 className='text-xl font-semibold text-white sm:text-2xl'>{title}</h2>
					<p className='line-clamp-3 text-sm leading-6 text-stone-300'>{description}</p>
				</div>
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
