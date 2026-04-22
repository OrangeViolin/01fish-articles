export default [
  {
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'script',
      globals: {
        window: 'readonly', document: 'readonly', localStorage: 'readonly',
        console: 'readonly', setTimeout: 'readonly', clearTimeout: 'readonly',
        fetch: 'readonly', confirm: 'readonly', FileReader: 'readonly',
        Promise: 'readonly', Blob: 'readonly', HTMLElement: 'readonly',
        Image: 'readonly', alert: 'readonly', location: 'readonly',
        navigator: 'readonly'
      }
    },
    rules: {
      'no-undef': 'error',
      'no-unused-vars': 'off',
      'no-empty': 'off',
      'no-redeclare': 'warn'
    }
  }
];
