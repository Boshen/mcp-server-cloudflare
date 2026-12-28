import { defineConfig } from 'vite-plus'

export default defineConfig({
	test: {
		setupFiles: [`${__dirname}/src/test/setup.ts`],
		environment: 'node',
	},
})
