import firebaseSecurityRules from '@firebase/eslint-plugin-security-rules';

export default [
  {
    ignores: ['dist/**/*', 'node_modules/**/*', 'src/**/*', 'public/**/*', 'vite.config.ts'],
  },
  firebaseSecurityRules.configs['flat/recommended'],
];
