import js from '@eslint/js'
import globals from 'globals'

export default [
  { ignores: ['dist/**'] },
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'module',
      globals: globals.browser,
    },
    ...js.configs.recommended,
  },
]
