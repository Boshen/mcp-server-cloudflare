import { mkdirSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { cloudflareTest } from '@cloudflare/vitest-plugin'
import { defineConfig } from 'vite-plus'
import { experimental_readRawConfig } from 'wrangler'

import type { Env } from './server/sandbox.server.context'

/**
 * The pool needs Docker when wrangler.jsonc has `containers`. No test starts a container, so give the
 * pool a copy without them.
 */
function writePoolConfig(): string {
	const { rawConfig } = experimental_readRawConfig({ config: `${__dirname}/wrangler.jsonc` })
	const { containers: _containers, env: _env, ...config } = rawConfig
	const outDir = `${__dirname}/.wrangler/vitest`
	mkdirSync(outDir, { recursive: true })
	const configPath = `${outDir}/wrangler.json`
	writeFileSync(
		configPath,
		JSON.stringify({ ...config, main: path.resolve(__dirname, config.main ?? '') })
	)
	return configPath
}

// Worker transport and Durable Object boundary tests run under workerd.
export default defineConfig({
	plugins: [
		cloudflareTest({
			remoteBindings: false,
			wrangler: { configPath: writePoolConfig() },
			miniflare: {
				bindings: { ENVIRONMENT: 'test' } satisfies Partial<Env>,
			},
		}),
	],
	test: {
		// The Workers plugin drops the source maps of cached modules, so failures would point at wrong lines.
		fsModuleCache: false,
		include: ['server/**/*.spec.ts'],
	},
})
