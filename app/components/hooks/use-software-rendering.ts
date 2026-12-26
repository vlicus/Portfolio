import { useSyncExternalStore } from 'react'

// Names browsers give their CPU renderers: Windows' fallback driver, Chrome's SwiftShader and Mesa's llvmpipe
const softwareRenderer = /basic render|swiftshader|llvmpipe|software/i

let rendersInSoftware: boolean | undefined

// Read once, since each check creates a WebGL context
function getSnapshot() {
	if (rendersInSoftware !== undefined) return rendersInSoftware

	const gl = document.createElement('canvas').getContext('webgl')
	// No WebGL at all also means no usable GPU
	if (!gl) return (rendersInSoftware = true)

	const info = gl.getExtension('WEBGL_debug_renderer_info')
	const renderer = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER))
	// Browsers cap how many contexts a page holds, so this one is released right away
	gl.getExtension('WEBGL_lose_context')?.loseContext()
	return (rendersInSoftware = softwareRenderer.test(renderer))
}

function subscribe() {
	return () => {}
}

// Without GPU acceleration (remote desktops, virtual machines, a blocked or crashed driver) the browser composites every frame on the CPU.
// The server cannot know, so it renders as if there were a GPU and the client corrects it right after hydration.
export function useSoftwareRendering() {
	return useSyncExternalStore(subscribe, getSnapshot, () => false)
}
