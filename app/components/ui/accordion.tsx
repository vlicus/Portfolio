import { ComponentProps } from 'react'
import { Root, Item, Header, Trigger, Content } from '@radix-ui/react-accordion'

import { cn } from '@lib/utils'

type RootProps = ComponentProps<typeof Root>
type ItemProps = ComponentProps<typeof Item>
type TriggerProps = ComponentProps<typeof Trigger>
type ContentProps = ComponentProps<typeof Content>

function Accordion(context: RootProps) {
	const { ...props } = context
	return <Root data-slot='accordion' {...props} />
}

function AccordionItem(context: ItemProps) {
	const { ...props } = context
	return <Item data-slot='accordion-item' {...props} />
}

function AccordionTrigger(context: TriggerProps) {
	const { className, ...props } = context
	return (
		<Header className='flex'>
			<Trigger
				className={cn(
					'flex-1 cursor-pointer text-left outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/70 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950',
					className
				)}
				data-slot='accordion-trigger'
				{...props}
			/>
		</Header>
	)
}

function AccordionContent(context: ContentProps) {
	const { className, ...props } = context
	return (
		<Content
			className={cn(
				'overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down motion-reduce:animate-none',
				className
			)}
			data-slot='accordion-content'
			{...props}
		/>
	)
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger }
