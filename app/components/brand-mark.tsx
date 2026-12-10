import { brandMarkPath, brandMarkViewBox } from '@lib/brand'

type BrandMarkProps = Readonly<{ className?: string }>

// Decorative everywhere it is used: the name next to it (or the page itself) carries the meaning
export function BrandMark(context: BrandMarkProps) {
	return (
		<svg aria-hidden className={context.className} fill='currentColor' viewBox={brandMarkViewBox} xmlns='http://www.w3.org/2000/svg'>
			<path d={brandMarkPath} fillRule='evenodd' />
		</svg>
	)
}
