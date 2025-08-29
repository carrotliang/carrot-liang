import { defineThemeConfig } from 'vuepress-theme-plume'
import { navbar } from './navbar'
import { notes } from './notes'

// 保留备案号原文，为两种语言分别提供链接说明。
function footer(icp: string, security: string) {
  return {
    message: `
      <a href="https://beian.miit.gov.cn/" target="_blank" title="${icp}"><span lang="zh-CN">京ICP备2025119193号</span></a>
      <a href="https://beian.mps.gov.cn/#/query/webSearch?code=11011402054588" target="_blank" title="${security}">
        <img src="/img/ga-logo.png" width="16" alt="">&nbsp;<span lang="zh-CN">京公网安备11011402054588号</span>
      </a>`,
    copyright: '',
  }
}

/**
 * @see https://theme-plume.vuejs.press/config/basic/
 */
export default defineThemeConfig({
  logo: '/img/carrot.png',

  appearance: true,  // 配置 深色模式

  social: [
     { icon: 'github', link: 'https://github.com/carrotliang' },
  ],
  navbarSocialInclude: ['github'], // 允许显示在导航栏的 social 社交链接
  // aside: true, // 页内侧边栏， 默认显示在右侧
  // outline: [2, 3], // 页内大纲， 默认显示 h2, h3

  /**
   * 文章版权信息
   * @see https://theme-plume.vuejs.press/guide/features/copyright/
   */
  // copyright: true,

  // prevPage: true,   // 是否启用上一页链接
  // nextPage: true,   // 是否启用下一页链接
  // createTime: true, // 是否显示文章创建时间

  /**
   * @see https://theme-plume.vuejs.press/config/basic/#profile
   */
  profile: {
    avatar: '/img/carrotliang.png',
    name: 'CARROT LIANG',
    description: '',
    circle: true,
    location: 'Beijing',
    // organization: '',
  },

  locales: {
    '/': {
      navbar: navbar('/'),
      notes,
      sidebarMenuLabel: '目录',
      profile: { location: '北京' },
      footer: footer('ICP备案', '公安联网备案'),
    },
    '/en/': {
      navbar: navbar('/en/'),
      // Plume 会为每种语言改写 notes.dir，两个语种需要独立的配置对象。
      notes: { ...notes },
      footer: footer('ICP registration', 'Public security registration'),
    },
  },

  /**
   * 公告板
   * @see https://theme-plume.vuejs.press/guide/features/bulletin/
   */
  // bulletin: {
  //   layout: 'top-right',
  //   contentType: 'markdown',
  //   title: '公告板标题',
  //   content: '公告板内容',
  // },

  /* 过渡动画 @see https://theme-plume.vuejs.press/config/basic/#transition */
  // transition: {
  //   page: true,        // 启用 页面间跳转过渡动画
  //   postList: true,    // 启用 博客文章列表过渡动画
  //   appearance: 'fade',  // 启用 深色模式切换过渡动画, 或配置过渡动画类型
  // },

})
