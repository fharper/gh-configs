import { existsSync } from 'node:fs';
import path from 'node:path';
import { defineConfig, includeIgnoreFile } from 'eslint/config';
import { defaultFilePatterns, neostandard } from 'neostandard';

// The workflow keeps this file in .tools/eslint/, so look for .gitignore in the folder ESLint runs from
const gitignore = path.resolve('.gitignore');

export default defineConfig([
    ...(existsSync(gitignore) ? [includeIgnoreFile(gitignore, { gitignoreResolution: true })] : []),
    ...neostandard({ semi: true, env: ['node'] }),
    {
        files: defaultFilePatterns.all,
        languageOptions: { ecmaVersion: 'latest' },
        rules: {
            '@stylistic/indent': ['error', 4],
            '@stylistic/padded-blocks': 'off',
            '@stylistic/space-before-function-paren': 'off',
        },
    },
]);
