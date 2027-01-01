import { cloudflareTest } from '@cloudflare/vitest-plugin'
import { defineConfig } from 'vite-plus'

import type { Env } from './src/cloudflare-blog.context'

export type TestEnv = Env

export default defineConfig({
	plugins: [
		cloudflareTest({
			remoteBindings: false,
			wrangler: { configPath: `${__dirname}/wrangler.jsonc` },
		}),
	],

	test: {
		// The Workers plugin drops the source maps of cached modules, so failures would point at wrong lines.
		fsModuleCache: false,
	},
})
