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
		include: ['**/*.eval.?(c|m)[jt]s?(x)'],
	},
})
