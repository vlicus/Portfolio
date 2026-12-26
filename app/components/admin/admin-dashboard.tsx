import { Page } from '@components/page-shell'
import type { CompanyVisits, Count, DashboardData } from '@lib/admin'

// shortcut: Spanish only, because only the site owner reads this page and its copy stays out of the catalogs every visitor downloads; move it to app/messages if it ever needs another language
const sectionTitle = 'text-sm font-medium uppercase tracking-[0.2em] text-cyan-300'

function plural(count: number, word: string) {
	return `${count} ${word}${count === 1 ? '' : 's'}`
}

function CompanyCard(context: Readonly<{ company: CompanyVisits }>) {
	const { name, visitors, pageviews, lastVisit, pages } = context.company

	return (
		<li className='app-panel p-5'>
			<div className='flex items-baseline justify-between gap-4'>
				<h3 className='truncate text-lg font-semibold text-white'>{name}</h3>
				<span className='shrink-0 text-xs text-stone-400'>Última visita: {lastVisit}</span>
			</div>
			<p className='mt-1 text-sm text-stone-300'>
				{plural(visitors, 'visitante')} · {plural(pageviews, 'vista')}
			</p>
			<ul className='mt-3 flex flex-wrap gap-2'>
				{pages.map(({ label, value }) => (
					<li key={label} className='rounded-full border border-cyan-300/15 bg-cyan-300/10 px-3 py-1 text-xs text-cyan-50'>
						{label} · {value}
					</li>
				))}
			</ul>
		</li>
	)
}

function DailyChart(context: Readonly<{ days: Count[] }>) {
	const { days } = context
	const max = Math.max(1, ...days.map(day => day.value))

	return (
		<section className='app-panel p-5'>
			<div className='flex items-baseline justify-between gap-4'>
				<h2 className={sectionTitle}>Vistas por día</h2>
				<span className='text-xs text-stone-400'>máx. {max}</span>
			</div>
			<ol aria-label='Vistas por día, últimos 30 días' className='mt-4 flex h-32 items-end gap-0.5 border-b border-white/10'>
				{days.map(({ label, value }) => (
					<li key={label} className='flex h-full flex-1 items-end' title={`${label}: ${value}`}>
						<span className='sr-only'>{`${label}: ${plural(value, 'vista')}`}</span>
						<span aria-hidden className='w-full rounded-t-[4px] bg-cyan-400' style={{ height: `${(value / max) * 100}%` }} />
					</li>
				))}
			</ol>
			<div aria-hidden className='mt-2 flex justify-between text-xs text-stone-400'>
				<span>{days[0]?.label}</span>
				<span>{days.at(-1)?.label}</span>
			</div>
		</section>
	)
}

function RankedList(context: Readonly<{ title: string; items: Count[] }>) {
	const { title, items } = context

	return (
		<section className='app-panel p-5'>
			<h2 className={sectionTitle}>{title}</h2>
			{items.length === 0 && <p className='mt-4 text-sm text-stone-400'>Sin datos todavía</p>}
			<ol className='mt-4 space-y-2'>
				{items.map(({ label, value }) => (
					<li key={label} className='flex items-baseline justify-between gap-4 text-sm'>
						<span className='truncate text-stone-200'>{label}</span>
						<span className='tabular-nums text-white'>{value}</span>
					</li>
				))}
			</ol>
		</section>
	)
}

export function AdminDashboard(context: Readonly<{ data: DashboardData }>) {
	const { updatedAt, visitors, pageviews, daily, companies, companiesCut, pages, referrers, countries, devices } = context.data
	const stats = [
		{ label: 'Visitantes · 7 días', value: visitors.week },
		{ label: 'Visitantes · 30 días', value: visitors.month },
		{ label: 'Vistas · 7 días', value: pageviews.week },
		{ label: 'Vistas · 30 días', value: pageviews.month }
	]

	return (
		<Page className='max-w-4xl gap-10'>
			<header>
				<p className={sectionTitle}>Panel</p>
				<h1 className='mt-2 text-3xl font-semibold tracking-tight text-white'>Quién ha visto el portfolio</h1>
				<p className='mt-2 text-sm text-stone-400'>Últimos 30 días · actualizado {updatedAt}</p>
			</header>

			<section className='space-y-4'>
				<h2 className={sectionTitle}>Empresas</h2>
				{companies.length === 0 && <p className='text-sm text-stone-400'>Nadie ha entrado todavía con un enlace ?ref=.</p>}
				{companiesCut && <p className='text-sm text-stone-400'>Hay más páginas con ref de las que devuelve una consulta: faltan las menos vistas.</p>}
				<ul className='space-y-3'>
					{companies.map(company => (
						<CompanyCard key={company.name} company={company} />
					))}
				</ul>
			</section>

			<section className='space-y-4'>
				<h2 className={sectionTitle}>Resumen</h2>
				<dl className='grid grid-cols-2 gap-3 lg:grid-cols-4'>
					{stats.map(({ label, value }) => (
						<div key={label} className='app-panel p-5'>
							<dt className='text-xs text-stone-400'>{label}</dt>
							<dd className='mt-1 text-3xl font-semibold tabular-nums text-white'>{value}</dd>
						</div>
					))}
				</dl>
				<DailyChart days={daily} />
			</section>

			<section className='space-y-4'>
				<h2 className={sectionTitle}>General</h2>
				<div className='grid gap-3 sm:grid-cols-2'>
					<RankedList title='Páginas' items={pages} />
					<RankedList title='De dónde llegan' items={referrers} />
					<RankedList title='Países' items={countries} />
					<RankedList title='Dispositivos' items={devices} />
				</div>
			</section>
		</Page>
	)
}
