import { cloudflareTest } from '@cloudflare/vitest-plugin'
import { defineConfig } from 'vite-plus'

export default defineConfig({
	plugins: [
		cloudflareTest({
			remoteBindings: false,
			wrangler: { configPath: `${__dirname}/wrangler.json` },
		}),
	],
	test: {
		// The Workers plugin drops the source maps of cached modules, so failures would point at wrong lines.
		fsModuleCache: false,
	},
})
