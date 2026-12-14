import react from '@astrojs/react'
import tailwind from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

// Output is served under /tools/convert/ by the oriz-tools umbrella Worker.
export default defineConfig({
  site: 'https://oriz.in',
  base: '/tools/convert',
  trailingSlash: 'always',
  output: 'static',
  integrations: [react()],
  vite: { plugins: [tailwind()] },
})
