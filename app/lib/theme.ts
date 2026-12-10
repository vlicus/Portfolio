import { createIsomorphicFn } from '@tanstack/react-start'
import { getCookie } from '@tanstack/react-start/server'

export type Theme = 'light' | 'dark'

const readThemeCookie = createIsomorphicFn()
	.server(() => getCookie('theme'))
	.client(() => /(?:^|; )theme=(\w+)/.exec(document.cookie)?.[1])

// undefined means the visitor never chose: the CSS then follows the browser preference and falls back to dark
export function getTheme(): Theme | undefined {
	const value = readThemeCookie()

	return value === 'light' || value === 'dark' ? value : undefined
}
