import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react-swc'
import path from 'path'
import { execSync } from 'node:child_process'

const git = (args: string) => {
  try { return execSync(`git ${args}`, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim() } catch { return '' }
}
// Build number: the commit count (always rising), plus the short commit hash.
// Falls back to the host's commit variable when the clone has no git history.
const sha = (git('rev-parse --short HEAD') || (process.env.CF_PAGES_COMMIT_SHA ?? '').slice(0, 7) || 'dev')
const build = `${git('rev-list --count HEAD') || '0'}`

export default defineConfig({
  plugins: [react()],
  define: {
    __BUILD_NUMBER__: JSON.stringify(build),
    __BUILD_SHA__: JSON.stringify(sha),
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    globals: true,
    css: false,
  },
  server: {
    port: 5173,
    open: true,
  },
})
