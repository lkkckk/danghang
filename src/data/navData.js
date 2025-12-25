/**
 * 导航数据配置
 * 
 * icon 字段说明:
 * - 使用 Lucide 图标名称 (如 'globe', 'code-2')
 * - 完整图标列表请查阅: https://lucide.dev/icons/
 * - 图标将通过 src/utils/icons.js 模块渲染
 */
export const navData = [
    {
        id: 'common',
        title: '常用推荐',
        icon: 'globe',
        colorClass: 'text-blue-500 bg-blue-50',
        links: [
            { name: 'Google', url: 'https://www.google.com', desc: '全球搜索' },
            { name: 'Bilibili', url: 'https://www.bilibili.com', desc: '弹幕视频' },
            { name: 'GitHub', url: 'https://github.com', desc: '代码托管' },
            { name: 'ChatGPT', url: 'https://chat.openai.com', desc: 'AI 助手' },
            { name: '知乎', url: 'https://www.zhihu.com', desc: '知识社区' },
            { name: 'YouTube', url: 'https://www.youtube.com', desc: '视频平台' },
        ]
    },
    {
        id: 'dev',
        title: '开发工具',
        icon: 'code-2',
        colorClass: 'text-emerald-500 bg-emerald-50',
        links: [
            { name: 'Stack Overflow', url: 'https://stackoverflow.com', desc: '技术问答' },
            { name: 'MDN Web Docs', url: 'https://developer.mozilla.org', desc: 'Web 文档' },
            { name: 'Vercel', url: 'https://vercel.com', desc: '前端部署' },
            { name: 'React', url: 'https://react.dev', desc: 'UI 库' },
            { name: 'Tailwind CSS', url: 'https://tailwindcss.com', desc: 'CSS 框架' },
            { name: 'Docker', url: 'https://www.docker.com', desc: '容器化' },
        ]
    },
    {
        id: 'design',
        title: '设计灵感',
        icon: 'palette',
        colorClass: 'text-purple-500 bg-purple-50',
        links: [
            { name: 'Dribbble', url: 'https://dribbble.com', desc: '设计社区' },
            { name: 'Behance', url: 'https://www.behance.net', desc: '作品展示' },
            { name: 'Figma', url: 'https://www.figma.com', desc: '协作设计' },
            { name: 'Pinterest', url: 'https://www.pinterest.com', desc: '灵感瀑布流' },
            { name: 'Unsplash', url: 'https://unsplash.com', desc: '免费图库' },
            { name: 'Coolors', url: 'https://coolors.co', desc: '配色生成' },
        ]
    },
    {
        id: 'entertainment',
        title: '影音娱乐',
        icon: 'clapperboard',
        colorClass: 'text-rose-500 bg-rose-50',
        links: [
            { name: 'Netflix', url: 'https://www.netflix.com', desc: '流媒体' },
            { name: 'Spotify', url: 'https://open.spotify.com', desc: '音乐' },
            { name: '豆瓣', url: 'https://www.douban.com', desc: '影音评分' },
            { name: 'Steam', url: 'https://store.steampowered.com', desc: '游戏平台' },
            { name: 'Twitch', url: 'https://www.twitch.tv', desc: '游戏直播' },
        ]
    },
    {
        id: 'tools',
        title: '实用工具',
        icon: 'wrench',
        colorClass: 'text-amber-500 bg-amber-50',
        links: [
            { name: 'DeepL', url: 'https://www.deepl.com', desc: 'AI 翻译' },
            { name: 'Notion', url: 'https://www.notion.so', desc: '笔记协作' },
            { name: 'TinyPNG', url: 'https://tinypng.com', desc: '图片压缩' },
            { name: 'ConvertIO', url: 'https://convertio.co', desc: '格式转换' },
            { name: 'SpeedTest', url: 'https://www.speedtest.net', desc: '网速测试' },
        ]
    },
    {
        id: 'read',
        title: '阅读学习',
        icon: 'book-open',
        colorClass: 'text-cyan-500 bg-cyan-50',
        links: [
            { name: 'Medium', url: 'https://medium.com', desc: '深度阅读' },
            { name: '掘金', url: 'https://juejin.cn', desc: '技术社区' },
            { name: '少数派', url: 'https://sspai.com', desc: '效率生活' },
            { name: 'InfoQ', url: 'https://www.infoq.cn', desc: '架构资讯' },
        ]
    }
];

