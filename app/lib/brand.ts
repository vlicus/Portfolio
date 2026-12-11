import type { Theme } from '@lib/theme'

// Traced from the 512px icon; the single source for the header logo, the hero watermark and the favicon
export const brandMarkViewBox = '0 0 306 274.5'
export const brandMarkPath =
	'M0 0 L87 0.2 L144.2 127 L128.8 146.5 L127 145 L71.8 25.2 L41.8 24.8 L41.8 26 L119 164 L133 151.8 L147.5 134.2 L153.5 136.2 L159.8 136.2 L173 153 L181.2 160 L178 150.2 L136 72.2 L176.2 0.2 L306 0 L226 144.2 L187 72 L202.2 45 L229.8 44.8 L230 46.2 L215 72 L225.2 92.5 L226.8 93 L264.2 24.8 L190.8 24.8 L164.2 71 L202.8 145.5 L205.8 156.8 L206.2 169.2 L204 181.8 L200 191.5 L153.5 274.5 L152.2 274.2 L135 243.5Z M141.5 150.8 L121.2 168.2 L126 174.8 L136 165 L133.5 171.8 L127.8 180 L153.2 224.2 L179 178.8 L181.8 166.5 L174 159 L169.2 157.2 L162.8 152 L164.8 161.8 L170 166.2 L173 172.8 L172.5 174.2 L168.8 168.8 L161.8 163.5 L155.2 153.2 L151.2 162.5 L151.8 169.8 L145.5 176.8 L141.2 185.5 L143 175.8 L148.2 169 L147 154.5 L140.2 159.5Z'

const faviconColors = { dark: { tile: '#0b2239', mark: '#67e8f9' }, light: { tile: '#fff', mark: '#0e7490' } }

// Follows the site theme when the visitor chose one, and the browser's colour scheme otherwise
export function getFaviconHref(theme?: Theme) {
	const { tile, mark } = faviconColors[theme ?? 'dark']
	const followBrowser = theme ? '' : '<style>@media (prefers-color-scheme: light){rect{fill:#fff}path{fill:#0e7490}}</style>'
	const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">${followBrowser}<rect width="512" height="512" rx="112" fill="${tile}"/><path transform="translate(103 128)" fill="${mark}" fill-rule="evenodd" d="${brandMarkPath}"/></svg>`

	return `data:image/svg+xml,${encodeURIComponent(svg)}`
}
