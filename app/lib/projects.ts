import { alquilerSeguroImage, pokeFinderImage, portfolioImage, vrTourImage } from '@lib/assets'
import { portfolioRepoUrl, siteUrl } from '@lib/site'

export type ProjectDefinition = {
	id: 'portfolio' | 'pokefinder' | 'lsbuVrTour' | 'secureRent'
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
