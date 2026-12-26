export const HOME_HERO_TYPING = {
	typingDelayMs: 70,
	deletingDelayMs: 35,
	roleHoldDelayMs: 1400,
	roleSwitchDelayMs: 220
} as const

export const SITE_HEADER_SCROLL_OFFSET_PX = 20
export const SITE_HEADER_HIDE_OFFSET_PX = 80

export const SITE_NAV_ITEMS = [
	{ labelKey: 'home', basePath: '/' },
	{ labelKey: 'about', basePath: '/about' },
	{ labelKey: 'projects', basePath: '/projects' }
] as const

export const APP_BACKGROUND_GLOWS = [
	{
		key: 'left-cyan',
		left: '-8rem',
		top: '6rem',
		size: '24rem',
		background: 'radial-gradient(closest-side, rgba(34, 211, 238, 0.12) 40%, 60%, transparent)',
		delay: '0s',
		duration: '24s',
		className: 'hidden sm:block'
	},
	{
		key: 'right-sky',
		left: 'auto',
		top: '22%',
		size: '30rem',
		background: 'radial-gradient(closest-side, rgba(56, 189, 248, 0.1) 40%, 60%, transparent)',
		delay: '1.8s',
		duration: '28s',
		className: '-right-40'
	},
	{
		key: 'bottom-white',
		left: '28%',
		top: '72%',
		size: '18rem',
		background: 'radial-gradient(closest-side, rgba(255, 255, 255, 0.05) 40%, 60%, transparent)',
		delay: '0.8s',
		duration: '22s',
		className: 'hidden md:block'
	},
	{
		key: 'lower-cyan',
		left: '6%',
		top: '120%',
		size: '26rem',
		background: 'radial-gradient(closest-side, rgba(34, 211, 238, 0.1) 40%, 60%, transparent)',
		delay: '1.2s',
		duration: '26s',
		className: ''
	},
	{
		key: 'lower-sky',
		left: 'auto',
		top: '180%',
		size: '28rem',
		background: 'radial-gradient(closest-side, rgba(56, 189, 248, 0.1) 40%, 60%, transparent)',
		delay: '0.4s',
		duration: '30s',
		className: '-right-32'
	}
] as const

export const APP_BACKGROUND_STREAKS = [
	{
		key: 'left-streak',
		left: '12%',
		top: '34%',
		width: '10rem',
		background: 'linear-gradient(90deg, rgba(103,232,249,0), rgba(103,232,249,0.18), rgba(103,232,249,0))',
		delay: '0.2s',
		duration: '14s',
		className: 'hidden lg:block'
	},
	{
		key: 'right-streak',
		left: 'auto',
		top: '62%',
		width: '8rem',
		background: 'linear-gradient(90deg, rgba(125,211,252,0), rgba(125,211,252,0.16), rgba(125,211,252,0))',
		delay: '1.5s',
		duration: '16s',
		className: 'right-[10%] hidden md:block'
	}
] as const

export const APP_BACKGROUND_BEAMS = [
	{
		key: 'cyan-beam',
		left: '-6%',
		top: '8%',
		width: '24rem',
		height: '32rem',
		background: 'radial-gradient(ellipse 50% 100% at 50% 0%, rgba(34,211,238,0.12), transparent)',
		rotate: '-14deg',
		delay: '0s',
		duration: '26s',
		className: 'hidden md:block'
	},
	{
		key: 'sky-beam',
		left: 'auto',
		top: '22%',
		width: '20rem',
		height: '28rem',
		background: 'radial-gradient(ellipse 50% 100% at 50% 0%, rgba(125,211,252,0.1), transparent)',
		rotate: '18deg',
		delay: '1.2s',
		duration: '24s',
		className: 'right-[-4%] hidden lg:block'
	}
] as const

export const APP_BACKGROUND_NODES = [
	{
		key: 'node-left',
		left: '14%',
		top: '24%',
		size: '0.5rem',
		delay: '0.4s',
		duration: '12s',
		className: 'hidden md:block'
	},
	{
		key: 'node-center',
		left: '48%',
		top: '18%',
		size: '0.375rem',
		delay: '1.2s',
		duration: '10s',
		className: 'hidden lg:block'
	},
	{
		key: 'node-right',
		left: '78%',
		top: '44%',
		size: '0.5rem',
		delay: '2s',
		duration: '13s',
		className: 'hidden md:block'
	},
	{
		key: 'node-bottom',
		left: '34%',
		top: '72%',
		size: '0.375rem',
		delay: '0.8s',
		duration: '11s',
		className: 'hidden lg:block'
	}
] as const
