<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { usePageLang } from 'vuepress/client'

const lang = usePageLang()
const en = computed(() => lang.value === 'en-US')

// Keep a working server-rendered link even with JavaScript disabled or the feed unavailable.
const fallback = { version: '2.1.3', build: '18', notes: '' }
const release = ref(fallback)
const directory = '/carrotray/macos/'
const ns = 'http://www.andymatuschak.org/xml-namespaces/sparkle'

onMounted(async () => {
  try {
    const res = await fetch(directory + 'appcast.xml', { cache: 'no-cache', credentials: 'omit' })
    if (!res.ok) return
    const xml = new DOMParser().parseFromString(await res.text(), 'application/xml')
    const item = xml.querySelector('channel > item')
    if (!item || xml.getElementsByTagNameNS(ns, 'bundleIdentifier')[0]?.textContent !== 'cn.carrotech.carrotray') return
    const read = (key: string) => item.getElementsByTagNameNS(ns, key)[0]?.textContent ?? ''
    const version = read('shortVersionString')
    const build = read('version')
    if (!/^\d+\.\d+\.\d+$/.test(version) || !/^\d+$/.test(build) || Number(build) < Number(fallback.build)) return
    if (build === fallback.build && version !== fallback.version) return
    const path = directory + 'carrotray-' + version + '-' + build + '.dmg'
    if (item.querySelector('enclosure')?.getAttribute('url') !== 'https://carrotech.cn' + path) return
    const descriptions = Array.from(item.querySelectorAll('description'))
    const localized = descriptions.find(el => el.getAttribute('xml:lang')?.split('-')[0] === lang.value.split('-')[0])
    const notes = (localized ?? descriptions[0])?.textContent?.trim() ?? ''
    release.value = { version, build, notes }
  } catch {
    // Use the bundled fallback when offline.
  }
})
</script>

<template>
  <div class="carrotray-download">
    <a class="download" :href="directory + 'carrotray-' + release.version + '-' + release.build + '.dmg'" download>
      {{ en ? 'Download for macOS' : '下载 macOS 版' }}
    </a>
    <span>v{{ release.version }} · {{ en ? 'Apple silicon' : 'Apple 芯片' }} · macOS 14+</span>
    <a :href="directory + 'carrotray-' + release.version + '-' + release.build + '.dmg.sha256'" download>SHA-256</a>
  </div>
  <details v-if="release.notes" class="carrotray-notes">
    <summary>{{ en ? 'Release notes' : '本版更新说明' }}</summary>
    <p>{{ release.notes }}</p>
  </details>
</template>

<style scoped>
.carrotray-download {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 20px;
  margin: 24px 0 14px;
  color: var(--vp-c-text-2);
  font-size: 14px;
}
.carrotray-download .download {
  background: var(--vp-c-brand-1);
  color: #241800;
  padding: 10px 20px;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 600;
  text-decoration: none;
}
.carrotray-download .download:hover { background: var(--vp-c-brand-2); }
.carrotray-notes summary { cursor: pointer; }
.carrotray-notes p { white-space: pre-line; }
</style>
