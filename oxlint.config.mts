import {defineConfig} from 'oxlint';

export default defineConfig({
	categories: {
		correctness: 'warn',
	},
	options: {
		typeAware: true,
		typeCheck: true,
	},
	rules: {
		'const-comparisons': 'off',
	},
	overrides: [
		{
			files: ['**/*.test.ts', '**/*.test-d.ts'],
			rules: {
				'typescript/no-explicit-any': 'off',
				'no-useless-undefined': 'off',
				'no-inferrable-types': 'off',
			},
		},
	],
});
