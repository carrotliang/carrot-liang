import { defineNavbarConfig } from 'vuepress-theme-plume'

export function navbar(base: '/' | '/en/') {
  const en = base === '/en/'
  return defineNavbarConfig([
    { text: en ? 'Home' : '首页', link: base },
    { text: 'FAsset', link: `${base}fasset/` },
    { text: 'Carrotray', link: `${base}carrotray/` },
    { text: en ? 'Blog' : '博客', link: `${base}blog/`, activeMatch: `^${base}(blog|article)/` },
    { text: en ? 'Support' : '支持', link: `${base}support/` },
  ])
}
