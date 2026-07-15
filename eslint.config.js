import js from '@eslint-js';
import { defineConfig, globalIgnores } from 'eslint/config';
import tslint from 'typescript-eslint';
import perfectionist from 'eslint-plugin-perfectionist';
import eslintConfigPrettier from 'eslint-config-prettier';

export default defineConfig(
    globalIgnores(['**/dist/**', '**/node_modules/**', 'docs/**']),
    js.configs.recommended,
    {
        extends: [
            ...tslint.configs.strictTypeChecked,
            ...tslint.configs.stylisticTypeChecked
        ]
    },
    {
        files: ["**/*.ts", "**/*.mts", "**/*.cts"],
        languageOptions: {
            parserOptions: {
                projectService: true,
                tsconfigRootDir: import.meta.dirname
            }
        },
        plugins: [perfectionist],
        rules: {
            "@typescript/no-explicit-any": "error",
            "@typescript/explicit-function-return-type": "error",
            "perfectionist/sort-imports": ["error", { type: 'natural', order: 'asc' }],
            "perfectionist/sort-interfaces": 'error'
        }
    },
    eslintConfigPrettier
)