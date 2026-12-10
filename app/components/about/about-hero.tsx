// shortcut: about illustration hidden for now, restore this import with the image block below
// import { aboutImage } from '@lib/assets'
import { Plus } from 'lucide-react'

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@components/ui/accordion'
import { useTranslations } from '@lib/messages'

export function AboutHero() {
	const { about } = useTranslations()
	const { title, /* illustrationAlt, */ paragraphs, paragraphTitles, eyebrow } = about

	return (
		<section className='grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14'>
			<div className='space-y-5'>
				<p className='text-sm font-medium uppercase tracking-[0.3em] text-cyan-300'>{eyebrow}</p>
				<h1 className='text-4xl font-semibold tracking-tight text-white sm:text-5xl'>{title}</h1>
				<div aria-hidden className='h-px w-24 bg-linear-to-r from-cyan-300/80 to-transparent' />
			</div>

			<Accordion className='app-panel relative isolate grid overflow-hidden px-6 py-3 sm:px-8' defaultValue='0' type='single'>
				{/* Invisible sizer in the same grid cell: four closed rows plus the tallest paragraph, so the card keeps one height whichever step is open and nothing below it moves */}
				<div aria-hidden className='invisible col-start-1 row-start-1'>
					{paragraphTitles.map(stepTitle => (
						<div key={stepTitle} className='border-t border-transparent py-5 text-base font-semibold first:border-t-0'>
							{stepTitle}
						</div>
					))}
					<div className='grid grid-cols-[auto_minmax(0,1fr)] gap-4 pb-6 sm:gap-6'>
						<span className='font-mono text-sm'>00</span>
						{paragraphs.map(paragraph => (
							<p key={paragraph} className='col-start-2 row-start-1 text-base leading-7'>
								{paragraph}
							</p>
						))}
					</div>
				</div>
				<div className='col-start-1 row-start-1'>
					{paragraphs.map((paragraph, index) => (
						<AccordionItem key={paragraph} className='group relative overflow-hidden border-t border-cyan-300/10 first:border-t-0' value={String(index)}>
							{/* One scanner pass when the step opens, like the portrait hover */}
							<div
								aria-hidden
								className='pointer-events-none absolute inset-x-0 top-0 -z-10 h-16 bg-linear-to-b from-cyan-300/0 via-cyan-300/15 to-cyan-300/0 opacity-0 group-data-[state=open]:app-scan-once'
							/>
							<AccordionTrigger className='relative grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 rounded-lg py-5 aria-disabled:cursor-default sm:gap-6'>
								<span
									aria-hidden
									className='font-mono text-sm text-cyan-300/50 transition duration-300 group-data-[state=open]:text-cyan-300 group-data-[state=open]:[text-shadow:0_0_12px_var(--color-cyan-300)] motion-reduce:transition-none'>
									{String(index + 1).padStart(2, '0')}
								</span>
								<span className='text-base font-semibold text-white'>{paragraphTitles[index]}</span>
								<Plus aria-hidden className='size-4 text-cyan-300 transition duration-300 group-data-[state=open]:rotate-45 group-data-[state=open]:opacity-0 motion-reduce:transition-none' />
								<span
									aria-hidden
									className='absolute bottom-2 left-0 h-px w-24 origin-left scale-x-0 bg-linear-to-r from-cyan-300/80 to-transparent transition-transform duration-500 group-data-[state=open]:scale-x-100 motion-reduce:transition-none'
								/>
							</AccordionTrigger>
							<AccordionContent>
								<div className='grid grid-cols-[auto_minmax(0,1fr)] gap-4 pb-6 sm:gap-6'>
									{/* Invisible copy of the number keeps the text aligned under the title */}
									<span aria-hidden className='invisible font-mono text-sm'>
										00
									</span>
									<p className='text-base leading-7 text-stone-300 motion-safe:animate-in motion-safe:fade-in-0 motion-safe:slide-in-from-bottom-2 motion-safe:duration-500'>
										{paragraph}
									</p>
								</div>
							</AccordionContent>
						</AccordionItem>
					))}
				</div>
				<div aria-hidden className='absolute left-3 top-3 size-6 rounded-tl-lg border-l-2 border-t-2 border-cyan-300/60' />
				<div aria-hidden className='absolute bottom-3 right-3 size-6 rounded-br-lg border-b-2 border-r-2 border-cyan-300/60' />
			</Accordion>

			{/* shortcut: about illustration hidden for now, uncomment to bring it back
			<div className='overflow-hidden rounded-4xl border border-white/10 bg-white/5 p-4 shadow-xl shadow-slate-950/30 backdrop-blur'>
				<img alt={illustrationAlt} className='w-full object-contain' decoding='async' loading='lazy' src={aboutImage} />
			</div> */}
		</section>
	)
}
