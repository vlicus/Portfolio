import { alquilerSeguroImage, beaconImage, pokeFinderImage, portfolioImage, productGridEditorImage, vrTourImage } from '@lib/assets'
import { portfolioRepoUrl, siteUrl } from '@lib/site'

export type ProjectDefinition = {
	id: 'portfolio' | 'beacon' | 'productGridEditor' | 'pokefinder' | 'lsbuVrTour' | 'secureRent'
	title: string
	image: string
	// Tool names are the same in every language, so they live here and not in the message catalogs
	stack: readonly string[]
	github: string
	demo?: string
}

export type ProjectItem = {
	title: string
	description: string
	role: string
	stack: readonly string[]
	image: string
	github: string
	demo?: string
}

export const projectDefinitions: ProjectDefinition[] = [
	{
		id: 'portfolio',
		title: 'Portfolio',
		image: portfolioImage,
		stack: ['TypeScript', 'React 19', 'TanStack Start', 'Tailwind CSS'],
		github: portfolioRepoUrl,
		demo: siteUrl
	},
	{
		id: 'beacon',
		title: 'Beacon',
		image: beaconImage,
		stack: ['TypeScript', 'Next.js', 'Supabase', 'TanStack Query', 'Tailwind CSS'],
		github: 'https://github.com/vlicus/beacon',
		demo: 'https://beacon-radar-ai.vercel.app'
	},
	{
		id: 'productGridEditor',
		title: 'Product Grid Editor',
		image: productGridEditorImage,
		stack: ['TypeScript', 'Next.js', 'Zustand', 'dnd-kit', 'Vitest'],
		github: 'https://github.com/vlicus/product-grid-editor',
		demo: 'https://product-grid-editor.vercel.app'
	},
	{
		id: 'pokefinder',
		title: 'Pokefinder',
		image: pokeFinderImage,
		stack: ['JavaScript', 'PokeAPI'],
		github: 'https://github.com/vlicus/proyecto_colaborativo',
		demo: 'https://vlicus.github.io/proyecto_colaborativo/'
	},
	{
		id: 'lsbuVrTour',
		title: 'LSBU VR Tour',
		image: vrTourImage,
		stack: ['A-Frame', 'WebXR', 'JavaScript', 'Python'],
		github: 'https://github.com/vlicus/LSBU-AR-VR-TOUR'
	},
	{
		id: 'secureRent',
		title: 'Secure Rent',
		image: alquilerSeguroImage,
		stack: ['JavaScript', 'CSS', 'Node.js', 'Express', 'MySQL'],
		github: 'https://github.com/vlicus/PFB'
	}
] as const
