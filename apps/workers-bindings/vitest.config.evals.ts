import { cloudflareTest } from '@cloudflare/vitest-plugin'
import { defineConfig } from 'vite-plus'

export default defineConfig({
	plugins: [
		cloudflareTest({
			wrangler: { configPath: './wrangler.jsonc' },
			miniflare: {
				bindings: {
					ENVIRONMENT: 'test',
				},
			},
		}),
	],

	test: {
		// The Workers plugin drops the source maps of cached modules, so failures would point at wrong lines.
		fsModuleCache: false,
		include: ['**/*.eval.?(c|m)[jt]s?(x)'],
	},
})
