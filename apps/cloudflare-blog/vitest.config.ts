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

	test: {},
})
