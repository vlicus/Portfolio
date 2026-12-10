import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import babel from '@rolldown/plugin-babel'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'

const rootDir = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
	resolve: {
		alias: {
			'@': path.resolve(rootDir, './app')
		}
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
		react(),
		babel({ presets: [reactCompilerPreset()] })
	]
})
