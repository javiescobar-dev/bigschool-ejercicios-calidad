import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@features': path.resolve(__dirname, './src/features'),
      '@shared': path.resolve(__dirname, './src/shared'),
      '@context': path.resolve(__dirname, './src/context'),
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    // Node 25+ trae su propio localStorage (vacío sin --localstorage-file) que tapa el de jsdom
    poolOptions: {
      forks: { execArgv: ['--no-experimental-webstorage'] },
    },
    exclude: ['node_modules', 'e2e'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      exclude: [
        'node_modules/',
        'src/test/',
        'e2e/',
        '*.config.ts',
        '**/*.d.ts',
        '**/*.test.{ts,tsx}',
        '**/*.spec.{ts,tsx}',
        // 🏗️ INFRASTRUCTURE TIER (0%): TypeScript validates, no logic to test
        'src/shared/types/**',
        'src/main.tsx',
        '**/*.js',
      ],
      thresholds: {
        // 🎯 CORE (100 %): cálculos de dinero. Un bug = dinero perdido
        'src/shared/utils/**': {
          statements: 100, branches: 100, functions: 100, lines: 100,
        },
        'src/shared/strategies/**': {
          statements: 100, branches: 100, functions: 100, lines: 100,
        },
        // ⭐ IMPORTANT (80 %): interfaz de usuario. Un bug = persona frustrada
        'src/features/**': {
          statements: 80, branches: 80, functions: 80, lines: 80,
        },
        'src/App.tsx': {
          statements: 80, branches: 80, functions: 80, lines: 80,
        },
      },
    },
  },
})
