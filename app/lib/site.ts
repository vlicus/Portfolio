import { BriefcaseBusiness, Camera, Code2, type LucideIcon } from 'lucide-react'

export type SocialLink = {
	label: string
	href: string
	icon: LucideIcon
}

export const name = 'Samuel Cobas'
export const portfolioRepoUrl = 'https://github.com/vlicus/Portfolio'
// The CV lives outside the repo: replace cv.pdf in the `cv` release to update it, no deploy needed
export const resumeUrl = `${portfolioRepoUrl}/releases/download/cv/cv.pdf`
export const siteUrl = 'https://samuel-cobas-portfolio.vercel.app'
export const contactEmail = 'samu.cobas.ort@gmail.com'
export const aiTools = ['Claude', 'GitHub Copilot', 'Gemini'] as const
// Tool names are the same in every language, so they live here and not in the message catalogs
export const coreStack = ['TypeScript', 'JavaScript', 'React', 'Next.js', 'TanStack', 'Tailwind CSS', 'Node.js', 'SQL', 'MongoDB'] as const
export const toolStack = ['Git', 'GitHub', 'Vitest', 'Playwright', 'Postman', 'Swagger / OpenAPI', 'Figma', 'shadcn/ui', 'Zod', 'Vite'] as const
export const experienceStack = ['Next.js 16', 'React 19', 'TypeScript', 'TanStack Form', 'dnd-kit', 'TipTap', 'React Flow', 'Zod', 'next-intl'] as const

export const socialLinks: SocialLink[] = [
	{ label: 'GitHub', href: 'https://github.com/vlicus', icon: Code2 },
	{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/samuel-cobas/', icon: BriefcaseBusiness },
	{ label: 'Instagram', href: 'https://www.instagram.com/vlicus93/', icon: Camera }
]

export const footerLinks: SocialLink[] = socialLinks.filter(link => link.label !== 'Instagram')
