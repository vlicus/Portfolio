import { useEffect, useRef } from 'react'

const POINT_AREA_PX = 12000
const MAX_POINTS = 140
const LINK_DISTANCE_PX = 130
const POINTER_DISTANCE_PX = 180
const POINTER_PUSH_PX = 0.6
const SPEED_PX = 0.25
// The field moves at a fraction of the scroll speed, so it reads as a distant layer instead of sticking to the screen.
const SCROLL_FACTOR = 0.3
const OFFSCREEN = -9999
// Lines are grouped by opacity into this many steps, one stroke per step instead of one per line
const ALPHA_STEPS = 16
// The strongest line, the one touching the pointer
const MAX_LINE_ALPHA = 0.5
// Thin lines at opacity 0.5 look the same at 1.5x as at 2x, with about half the pixels to draw
const MAX_PIXEL_RATIO = 1.5

type Point = { x: number; y: number; vx: number; vy: number }

export function ParticleField() {
	const canvasRef = useRef<HTMLCanvasElement>(null)

	useEffect(() => {
		const canvas = canvasRef.current
		const context = canvas?.getContext('2d')

		if (!canvas || !context) return

		const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
		const pointer = { x: OFFSCREEN, y: OFFSCREEN }
		let points: Point[] = []
		let width = 0
		let height = 0
		let frame = 0
		let lastTime = 0
		let lastScroll = 0

		// The colour comes from the canvas text colour; reading it is a style lookup, so it happens only when the theme can change
		let color = getComputedStyle(canvas).color

		const draw = () => {
			context.clearRect(0, 0, width, height)
			context.strokeStyle = color
			context.fillStyle = color

			const lines = Array.from({ length: ALPHA_STEPS }, () => new Path2D())
			const dots = new Path2D()
			const line = (from: { x: number; y: number }, to: { x: number; y: number }, alpha: number) => {
				const path = lines[Math.min(ALPHA_STEPS - 1, Math.floor((alpha / MAX_LINE_ALPHA) * ALPHA_STEPS))]

				path.moveTo(from.x, from.y)
				path.lineTo(to.x, to.y)
			}

			points.forEach((point, index) => {
				const pointerDistance = Math.hypot(point.x - pointer.x, point.y - pointer.y)

				if (pointerDistance < POINTER_DISTANCE_PX) line(point, pointer, 0.5 * (1 - pointerDistance / POINTER_DISTANCE_PX))

				for (let next = index + 1; next < points.length; next += 1) {
					const other = points[next]
					const distance = Math.hypot(point.x - other.x, point.y - other.y)

					if (distance < LINK_DISTANCE_PX) line(point, other, 0.22 * (1 - distance / LINK_DISTANCE_PX))
				}

				dots.moveTo(point.x + 1.6, point.y)
				dots.arc(point.x, point.y, 1.6, 0, Math.PI * 2)
			})

			lines.forEach((path, step) => {
				context.globalAlpha = ((step + 0.5) / ALPHA_STEPS) * MAX_LINE_ALPHA
				context.stroke(path)
			})
			context.globalAlpha = 0.7
			context.fill(dots)
		}

		const readColor = () => {
			color = getComputedStyle(canvas).color
			// A still field (reduced motion) redraws in the new colour; a moving one picks it up on its next frame
			if (!frame) draw()
		}

		// scale keeps the speed the same on 60Hz and 120Hz screens
		const step = (scale: number) => {
			const scroll = window.scrollY * SCROLL_FACTOR
			const scrollDelta = scroll - lastScroll

			lastScroll = scroll

			for (const point of points) {
				const dx = point.x - pointer.x
				const dy = point.y - pointer.y
				const pointerDistance = Math.hypot(dx, dy)

				if (pointerDistance > 0 && pointerDistance < POINTER_DISTANCE_PX) {
					const push = (1 - pointerDistance / POINTER_DISTANCE_PX) * POINTER_PUSH_PX * scale

					point.x += (dx / pointerDistance) * push
					point.y += (dy / pointerDistance) * push
				}

				point.x += point.vx * scale
				point.y += point.vy * scale - scrollDelta

				if (point.x < 0 || point.x > width) point.vx *= -1

				point.x = Math.min(Math.max(point.x, 0), width)
				// Points leaving the top or bottom come back on the other side, so scrolling never empties the field.
				point.y = ((point.y % height) + height) % height
			}
		}

		const tick = (time: number) => {
			step(Math.min(time - lastTime, 50) / 16.7)
			lastTime = time
			draw()
			frame = requestAnimationFrame(tick)
		}

		const stop = () => {
			cancelAnimationFrame(frame)
			frame = 0
		}

		const start = () => {
			if (reducedMotion || frame || !width) return

			lastTime = performance.now()
			lastScroll = window.scrollY * SCROLL_FACTOR
			frame = requestAnimationFrame(tick)
		}

		const resize = () => {
			const ratio = Math.min(window.devicePixelRatio, MAX_PIXEL_RATIO)

			width = canvas.clientWidth
			height = canvas.clientHeight
			canvas.width = width * ratio
			canvas.height = height * ratio
			context.setTransform(ratio, 0, 0, ratio, 0, 0)
			context.lineWidth = 1

			points = Array.from({ length: Math.min(MAX_POINTS, Math.round((width * height) / POINT_AREA_PX)) }, () => ({
				x: Math.random() * width,
				y: Math.random() * height,
				vx: (Math.random() - 0.5) * 2 * SPEED_PX,
				vy: (Math.random() - 0.5) * 2 * SPEED_PX
			}))

			// With reduced motion this single frame is all that is drawn.
			draw()
			start()
		}

		const handlePointerMove = (event: PointerEvent) => {
			const bounds = canvas.getBoundingClientRect()

			pointer.x = event.clientX - bounds.left
			pointer.y = event.clientY - bounds.top
		}

		const handlePointerLeave = () => {
			pointer.x = OFFSCREEN
			pointer.y = OFFSCREEN
		}

		const resizeObserver = new ResizeObserver(resize)
		// The theme is a class on <html>, or the system scheme when the visitor never chose one
		const themeObserver = new MutationObserver(readColor)
		const colorScheme = window.matchMedia('(prefers-color-scheme: light)')

		resizeObserver.observe(canvas)
		themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
		colorScheme.addEventListener('change', readColor)
		window.addEventListener('pointermove', handlePointerMove, { passive: true })
		document.documentElement.addEventListener('pointerleave', handlePointerLeave)

		return () => {
			stop()
			resizeObserver.disconnect()
			themeObserver.disconnect()
			colorScheme.removeEventListener('change', readColor)
			window.removeEventListener('pointermove', handlePointerMove)
			document.documentElement.removeEventListener('pointerleave', handlePointerLeave)
		}
	}, [])

	return <canvas ref={canvasRef} className='absolute inset-0 hidden size-full text-cyan-300 opacity-50 sm:block' />
}
