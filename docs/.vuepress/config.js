const path = require('path');

module.exports = {
  head: [
    [
      'link', {
        rel: 'icon',
        href: 'MistsRipplesIcon.ico'
      }
    ]
  ],
  title: 'Mist UI',
  description: 'Mist UI 组件库使用文档',
  base: '/mist-ui-next/',
  dest: path.resolve(__dirname, '../../docs-file'),
  themeConfig: {
    search: false,
    nav: [{
        text: '主页',
        link: '/'
      },
      {
        text: '组件',
        link: '/guide/'
      }
    ],
    sidebar: [{
        title: '指南',
        collapsable: false,
        sidebarDepth: 0,
        children: [
          ['/guide/', '介绍'],
          ['/guide/use', '上手使用'],
          ['/guide/useComponent', '按需引入'],
        ]
      },
      {
        title: '组件',
        collapsable: false,
        sidebarDepth: 0,
        children: [{
            title: 'Button 按钮',
            path: '/guide/base/button'
          },
          {
            title: 'Link 文字链接',
            path: '/guide/base/link'
          },
          {
            title: 'Switch 开关',
            path: '/guide/base/switch'
          },
          {
            title: 'Tabs 标签页',
            path: '/guide/base/tab'
          },
          {
            title: 'Badge 标记',
            path: '/guide/base/badge'
          },
          {
            title: 'Collapse 折叠面板',
            path: '/guide/base/collapse'
          },
          {
            title: 'Rate 评分',
            path: '/guide/base/rate'
          },
          {
            title: 'Card 卡片',
            path: '/guide/base/card'
          },
          {
            title: 'Message 消息',
            path: '/guide/base/message'
          },
          {
            title: 'Breadcrumb 面包屑',
            path: '/guide/base/breadcrumb'
          },
        ]
      },
    ],
  },
  plugins: ['demo-container'],
  configureWebpack: (config) => {
    config.resolve.alias['mist-ui'] = path.resolve(process.cwd(), './')
  }
}