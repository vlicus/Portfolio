import { useSyncExternalStore } from 'react'

// Names browsers give their CPU renderers: Windows' fallback driver, Chrome's SwiftShader and Mesa's llvmpipe
const softwareRenderer = /basic render|swiftshader|llvmpipe|software/i
// A median frame slower than this (under 40 fps) once the page has settled means the effects cost more than the device can draw
const SLOW_FRAME_MS = 25
const SAMPLE_FRAMES = 60

let lite: boolean | undefined
let measuring = false
const listeners = new Set<() => void>()

function rendersInSoftware() {
	const gl = document.createElement('canvas').getContext('webgl')
	// No WebGL at all also means no usable GPU
	if (!gl) return true

	const info = gl.getExtension('WEBGL_debug_renderer_info')
	const renderer = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER))
	// Browsers cap how many contexts a page holds, so this one is released right away
	gl.getExtension('WEBGL_lose_context')?.loseContext()
	return softwareRenderer.test(renderer)
}

// Catches a slow device whatever the cause: a weak GPU or CPU, a high-density screen, a power saver capping the frame rate
function measureFrameRate() {
	const sample = () => {
		const frames: number[] = []
		let last = performance.now()

		const tick = (now: number) => {
			frames.push(now - last)
			last = now
			if (frames.length < SAMPLE_FRAMES) {
				requestAnimationFrame(tick)
				return
			}
			// The median ignores the odd long frame, such as an image decoding or the wait while the tab was hidden
			frames.sort((a, b) => a - b)
			if (frames[SAMPLE_FRAMES / 2] <= SLOW_FRAME_MS) return
			lite = true
			listeners.forEach(listener => listener())
		}
		requestAnimationFrame(tick)
	}
	// Loading and hydration bring long frames of their own, so the sample waits for the page to settle
	const settle = () => setTimeout(sample, 1000)
	if (document.readyState === 'complete') settle()
	else window.addEventListener('load', settle, { once: true })
}

// Read once, since the check creates a WebGL context
function getSnapshot() {
	lite ??= rendersInSoftware()
	return lite
}

function subscribe(listener: () => void) {
	listeners.add(listener)
	if (!measuring && !getSnapshot()) {
		measuring = true
		measureFrameRate()
	}
	return () => {
		listeners.delete(listener)
	}
}

// True without GPU acceleration (remote desktops, virtual machines, a crashed driver) or on a device too slow for the effects.
// The server cannot know, so it renders the full background and the client corrects it after hydration or after the sample.
export function useLiteEffects() {
	return useSyncExternalStore(subscribe, getSnapshot, () => false)
}
