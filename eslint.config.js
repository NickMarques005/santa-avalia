import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'

export default tseslint.config(
  { ignores: ['dist'] },
  {
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
    },
    rules: {
      ...reactHooks.configs.recommended.rules,
      'react-refresh/only-export-components': [
        'warn',
        { allowConstantExport: true },
      ],
      // Prefixo _ = descartado de propósito (mesma convenção do tsc).
      '@typescript-eslint/no-unused-vars': [
        'error',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_', destructuredArrayIgnorePattern: '^_', ignoreRestSiblings: true },
      ],
    },
  },
  // Camadas: shared/ e resources/ são a base do app e não conhecem as features.
  // `warn` enquanto a reorganização (PLANO_ORGANIZACAO_FRONT R1/R2) zera as violações; depois vira `error`.
  {
    files: ['src/shared/**/*.{ts,tsx}', 'src/resources/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'warn',
        {
          patterns: [
            {
              group: ['@/features/*', '@features/*', '@*-feature/*', '**/features/*'],
              message:
                'shared/ e resources/ não importam features/. Mova o tipo/componente para shared/ (ou o uso para a feature).',
            },
          ],
        },
      ],
    },
  },
)
