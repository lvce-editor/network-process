import { defineConfig } from 'eslint/config'
import * as config from '@lvce-editor/eslint-config'

export default defineConfig([
  ...config.default,
  ...config.recommendedNode,
  {
    rules: {
      // TODO
      '@typescript-eslint/explicit-function-return-type': 'off',
      'unicorn/no-await-expression-member': 'off',
      '@typescript-eslint/unbound-method': 'off',
      'unicorn/consistent-function-scoping': 'off',
      '@typescript-eslint/prefer-readonly-parameter-types': 'off',
      'unicorn/no-process-exit': 'off',
      '@typescript-eslint/no-misused-promises': 'off',
      'no-console': 'off',
      'unicorn/no-array-method-this-argument': 'off',
      'prefer-destructuring': 'off',
      'unicorn/prefer-string-raw': 'off',
      'n/no-process-exit': 'off',
      'n/no-missing-import': 'off',

      '@typescript-eslint/no-deprecated': 'off',
      '@typescript-eslint/only-throw-error': 'off',
      '@typescript-eslint/await-thenable': 'off',
      'jest/no-restricted-jest-methods': 'off',
    },
  },
  {
    // The network process implements IPC adapters for its supported child process transports.
    files: ['packages/network-process/package.json'],
    rules: {
      'virtual-dom/no-restricted-dependencies': [
        'error',
        {
          restrictions: {
            '@lvce-editor/ipc': '^14.4.0',
            '@lvce-editor/json-rpc': '^7.0.0',
          },
        },
      ],
    },
  },
  {
    files: [
      'packages/network-process/src/parts/Callback/Callback.ts',
      'packages/network-process/src/parts/IpcChildModule/IpcChildModule.ts',
      'packages/network-process/src/parts/JsonRpc/JsonRpc.ts',
    ],
    rules: {
      'rpc/no-low-level-rpc-packages': [
        'error',
        { allow: ['@lvce-editor/ipc', '@lvce-editor/json-rpc'] },
      ],
    },
  },
])
