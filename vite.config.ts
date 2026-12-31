import cloudflare from '@cloudflare/oxlint-config/vite-plus'
import { defineConfig } from 'vite-plus'

export default defineConfig({
	test: {
		projects: ['apps/*/vitest.config.ts', 'packages/*/vitest.config.ts'],
	},
	fmt: {
		trailingComma: 'es5',
		tabWidth: 2,
		useTabs: true,
		semi: false,
		singleQuote: true,
		printWidth: 100,
		sortPackageJson: false,
		sortImports: {
			newlinesBetween: false,
			customGroups: [
				{ groupName: 'repo-type', modifiers: ['type'], elementNamePattern: ['@repo/**'] },
				{ groupName: 'repo', elementNamePattern: ['@repo/**'] },
			],
			groups: [
				'value-builtin',
				['value-external', 'value-internal', 'value-subpath'],
				{ newlinesBetween: true },
				'repo',
				{ newlinesBetween: true },
				'value-parent',
				'value-sibling',
				'value-index',
				{ newlinesBetween: true },
				'type-builtin',
				['type-external', 'type-internal', 'type-subpath'],
				'repo-type',
				'type-parent',
				'type-sibling',
				'type-index',
				'unknown',
			],
		},
		overrides: [
			{
				files: ['*.jsonc', '*.code-workspace'],
				options: { trailingComma: 'none' },
			},
		],
		ignorePatterns: [
			'.changeset',
			// `changeset version` writes code blocks that Oxfmt formats differently.
			'**/CHANGELOG.md',
			'.github/',
			'pnpm-lock.yaml',
			'worker-configuration.d.ts',
			'**/dist/**',
			'packages/tools/src/test/fixtures/changesets/invalid-json/*.json',
		],
	},
	lint: {
		extends: [cloudflare],
		env: cloudflare.env,
		jsPlugins: ['eslint-plugin-turbo', { name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
		// Wrangler generates `worker-configuration.d.ts` with `/* eslint-disable */`.
		ignorePatterns: [...cloudflare.ignorePatterns, 'worker-configuration.d.ts'],
		options: {
			typeAware: true,
			typeCheck: true,
		},
		rules: {
			// Rules from the previous ESLint config that the preset does not enable.
			'eslint/no-constant-condition': ['error', { checkLoops: 'all' }],
			'eslint/no-inner-declarations': 'error',
			'eslint/prefer-rest-params': 'error',
			'eslint/prefer-spread': 'error',
			'typescript/no-namespace': 'error',
			// `ban-types` also reported `{}` inside intersections such as `T & {}`.
			'typescript/no-restricted-types': [
				'error',
				{ types: { '{}': 'Use `object`, `unknown` or `Record<string, never>`.' } },
			],
			'typescript/no-this-alias': 'error',
			'typescript/no-wrapper-object-types': 'error',
			// Without a turbo.json, the environment variables that code may read are listed here.
			'turbo/no-undeclared-env-vars': [
				'error',
				{
					allowList: [
						'^CLOUDFLARE_ACCOUNT_ID$',
						'^CLOUDFLARE_API_TOKEN$',
						'^CLOUDFLARE_STAGING_API_TOKEN$',
						'^FORCE_COLOR$',
						'^RUNNER_TEMP$',
					],
				},
			],

			'vite-plus/prefer-vite-plus-imports': 'error',

			// Options from the previous ESLint config.
			'eslint/no-unused-vars': [
				'error',
				{
					argsIgnorePattern: '^_',
					varsIgnorePattern: '^_',
					caughtErrorsIgnorePattern: '^_',
				},
			],
			'typescript/array-type': ['error', { default: 'array-simple' }],

			// `== null` is used on purpose to check for both null and undefined.
			'eslint/eqeqeq': ['error', 'always', { null: 'ignore' }],

			// Style only. Enabling these rewrites many lines and conflicts with open pull requests.
			'eslint/curly': 'off',
			'import/no-namespace': 'off',
			'quality/no-conditional-empty-object-spread': 'off',
			'unicorn/catch-error-name': 'off',
			'unicorn/consistent-function-scoping': 'off',
			'unicorn/numeric-separators-style': 'off',
			'unicorn/prefer-number-properties': 'off',
			'unicorn/prefer-string-replace-all': 'off',

			// API responses, tool parameters and MCP callbacks are loosely typed or asserted today.
			// Typing them needs its own review.
			'@nkzw/no-instanceof': 'off',
			'quality/no-chained-type-assertions': 'off',
			'quality/no-unknown-returns': 'off',
			'quality/no-unsafe-dictionary-type': 'off',
			'typescript/no-explicit-any': 'off',
			'typescript/no-non-null-assertion': 'off',
			'typescript/no-unnecessary-type-assertion': 'off',
			'typescript/no-unsafe-argument': 'off',
			'typescript/no-unsafe-assignment': 'off',
			'typescript/no-unsafe-call': 'off',
			'typescript/no-unsafe-member-access': 'off',
			'typescript/no-unsafe-return': 'off',
			'typescript/no-unsafe-type-assertion': 'off',
			'typescript/use-unknown-in-catch-callback-variable': 'off',

			// Existing patterns.
			'eslint/no-promise-executor-return': 'off', // `new Promise((r) => setTimeout(r, ms))`
			'oxc/no-accumulating-spread': 'off', // The lists are short.
			'typescript/no-misused-spread': 'off', // Callers pass headers as plain objects.

			// False positives.
			'import/export': 'off', // Two exports of the same type.
			'unicorn/no-invalid-fetch-options': 'off', // The method comes from the copied request.
		},
		overrides: [
			{
				// From the previous ESLint config. The preset turns it off for TypeScript files.
				files: ['**/*.{ts,tsx,mts,cts}'],
				rules: { 'eslint/no-class-assign': 'error' },
			},
			{
				// `ProvidedEnv` is extended through declaration merging.
				files: ['**/*.d.ts'],
				rules: {
					'typescript/no-empty-object-type': ['error', { allowInterfaces: 'with-single-extends' }],
				},
			},
			{
				// `cliError` returns an error that the CLI prints without a stack trace.
				files: ['packages/tools/**'],
				rules: {
					'typescript/only-throw-error': 'off',
					'typescript/unbound-method': 'off',
				},
			},
			{
				// Browser script for the demo page. ESLint only ran the Turborepo rule on it.
				files: ['apps/demo-day/frontend/**'],
				rules: {
					'eslint/no-case-declarations': 'off',
					'eslint/no-unused-expressions': 'off',
					'eslint/no-unused-vars': 'off',
					'eslint/no-useless-escape': 'off',
					'unicorn/prefer-dom-node-append': 'off',
					'unicorn/prefer-string-raw': 'off',
				},
			},
		],
	},
})
