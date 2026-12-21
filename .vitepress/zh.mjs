import {defineConfig} from "vitepress";

const langConfig = defineConfig({
  lang: 'zh-Hans',
  description: "简洁易用的 macOS 词典与翻译应用",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: '首页', link: '/zh/' },
      { text: '指南', link: '/zh/guide/installation' }
    ],

    sidebar: {
      '/zh/guide/': {
        base: '/zh/guide/',
        items: [
          { text: '安装', link: 'installation' },
          { text: '划词翻译', link: 'selected-translate' },
          { text: '截图 OCR', link: 'ocr' },
          { text: '朗读', link: 'tts' },
          { text: '服务配置', link: 'services' },
          { text: '自动语言检测', link: 'detection' },
          { text: '在 Easydict 中使用 Apple 词典', link: 'How-to-use-macOS-system-dictionary' },
          { text: '在 Easydict 中使用 Apple 翻译', link: 'How-to-use-macOS-system-translation' },
          { text: '常见问题', link: 'faq' },
        ]
      },
    },

    editLink: {
      pattern: 'https://github.com/tisfeng/easydict-docs/edit/main/:path',
      text: '在 GitHub 上编辑此页面'
    },
  }
})

export default langConfig
