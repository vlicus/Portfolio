import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import babel from '@rolldown/plugin-babel'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import { nitro } from 'nitro/vite'

const rootDir = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
	resolve: {
		// One alias per app folder (@components, @lib, ...); keep the list in step with tsconfig paths
		alias: Object.fromEntries(['assets', 'components', 'lib', 'messages', 'styles'].map(dir => [`@${dir}`, path.resolve(rootDir, 'app', dir)]))
	},
	server: {
		port: 3002
	},
	plugins: [
		tailwindcss(),
		tanstackStart({
			srcDirectory: 'app',
			router: {
				generatedRouteTree: 'routeTree.gen.ts'
			}
		}),
		// Builds the server for the host: Vercel is detected at build time, a plain Node server otherwise
		nitro(),
		react(),
		babel({ presets: [reactCompilerPreset()] })
	]
})
