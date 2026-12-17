import { defineUserConfig } from 'vuepress'
import { viteBundler } from '@vuepress/bundler-vite'
import { defaultTheme } from '@vuepress/theme-default'

export default defineUserConfig({
  title: 'Trail handbook',
  description: 'Maintenance notes for a walking trail',
  base: '/manual/',
  bundler: viteBundler({ viteOptions: { ssr: { noExternal: true } } }),
  theme: defaultTheme({
    navbar: ['/guide/'],
    sidebar: false,
    lastUpdated: false,
    contributors: false,
  }),
})
