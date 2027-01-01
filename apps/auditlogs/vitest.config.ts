import { cloudflareTest } from '@cloudflare/vitest-plugin'
import { defineConfig } from 'vite-plus'

import type { Env } from './src/auditlogs.context'

export interface TestEnv extends Env {
	CLOUDFLARE_MOCK_ACCOUNT_ID: string
	CLOUDFLARE_MOCK_API_TOKEN: string
}

export default defineConfig({
	plugins: [
		cloudflareTest({
			remoteBindings: false,
			wrangler: { configPath: `${__dirname}/wrangler.jsonc` },
			miniflare: {
				bindings: {
					CLOUDFLARE_MOCK_ACCOUNT_ID: 'mock-account-id',
					CLOUDFLARE_MOCK_API_TOKEN: 'mock-api-token',
				} satisfies Partial<TestEnv>,
			},
		}),
	],

	test: {
		// The Workers plugin drops the source maps of cached modules, so failures would point at wrong lines.
		fsModuleCache: false,
		setupFiles: ['@repo/mcp-common/src/test/msw-setup.ts'],
	},
})
