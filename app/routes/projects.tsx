import { createFileRoute } from '@tanstack/react-router'

import { Page } from '@components/page-shell'
import { ProjectCard } from '@components/projects/project-card'
import { defaultLocale, validateRootSearch } from '@lib/locale'
import { useTranslations } from '@lib/messages'
import { createPageHead } from '@lib/metadata'
import { projectDefinitions } from '@lib/projects'

export const Route = createFileRoute('/projects')({
	validateSearch: validateRootSearch,
	loaderDeps: ({ search }) => ({ lang: search.lang }),
	loader: ({ deps }) => deps.lang ?? defaultLocale,
	head: ({ loaderData }) => createPageHead(loaderData ?? defaultLocale, '/projects', 'projects'),
	component: ProjectsPage
})

function ProjectsPage() {
	const { projects } = useTranslations()

	return (
		<Page className='max-w-6xl gap-16'>
			<section className='space-y-4'>
				<p className='text-sm font-medium uppercase tracking-[0.3em] text-cyan-300'>{projects.page.eyebrow}</p>
				<h1 className='text-4xl font-semibold tracking-tight text-white sm:text-5xl'>{projects.page.title}</h1>
				<p className='max-w-3xl text-base leading-7 text-stone-300'>{projects.page.description}</p>
			</section>

			<section className='app-panel relative isolate overflow-hidden p-6'>
				<div aria-hidden className='absolute -right-24 -top-24 -z-10 size-64 rounded-full bg-cyan-300/10 blur-3xl' />
				<p className='text-sm font-medium uppercase tracking-[0.3em] text-cyan-300'>{projects.experience.eyebrow}</p>
				<div className='mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1'>
					<h2 className='text-2xl font-semibold text-white'>{projects.experience.title}</h2>
					<p className='font-mono text-sm text-cyan-300/70 light:text-cyan-300'>{projects.experience.period}</p>
				</div>
				<p className='mt-3 max-w-3xl text-base leading-7 text-stone-300'>{projects.experience.description}</p>
				<ul className='mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2'>
					{projects.experience.highlights.map(highlight => (
						<li key={highlight} className='border-l border-cyan-300/30 pl-4 text-sm leading-6 text-stone-200'>
							{highlight}
						</li>
					))}
				</ul>
			</section>

			<section className='grid gap-6 sm:gap-8 lg:grid-cols-2'>
				{projectDefinitions.map((project, index) => (
					<ProjectCard
						key={project.title}
						labels={projects.labels}
						number={String(index + 1).padStart(2, '0')}
						project={{
							title: project.title,
							description: projects.descriptions[project.id],
							role: projects.roles[project.id],
							stack: project.stack,
							image: project.image,
							github: project.github,
							demo: project.demo
						}}
					/>
				))}
			</section>
		</Page>
	)
}
