// vitest.config.unit.ts
import { defineConfig, mergeConfig } from 'vitest/config'
import base from './vitest.config'

export default mergeConfig(
  base,
  defineConfig({
    test: {
      include: ['src/__tests__/**/*.unit.spec.ts'],
      testTimeout: 30_000,
      hookTimeout: 30_000,
    },
  }),
)
