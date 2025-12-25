/**
 * 图标工具模块 - 使用 Lucide Icons (本地化，无需网络)
 * 
 * Lucide 是一个开源图标库，包含 1500+ 个高质量 SVG 图标
 * 官方文档: https://lucide.dev/icons/
 */
import { createIcons, icons } from 'lucide';

// 导出所有图标供按需使用
export { icons };

// 导出常用图标映射 (可按需扩展)
export const categoryIcons = {
    // 常用分类
    common: 'globe',
    dev: 'code-2',
    design: 'palette',
    entertainment: 'clapperboard',
    tools: 'wrench',
    read: 'book-open',

    // 扩展图标 (可按需添加)
    search: 'search',
    home: 'home',
    settings: 'settings',
    user: 'user',
    star: 'star',
    heart: 'heart',
    folder: 'folder',
    file: 'file-text',
    link: 'link',
    external: 'external-link',
    chart: 'bar-chart-3',
    database: 'database',
    server: 'server',
    cloud: 'cloud',
    lock: 'lock',
    mail: 'mail',
    message: 'message-circle',
    calendar: 'calendar',
    clock: 'clock',
    download: 'download',
    upload: 'upload',
    image: 'image',
    video: 'video',
    music: 'music',
    terminal: 'terminal',
    github: 'github',
    chrome: 'chrome',
};

/**
 * 获取 Lucide 图标的 SVG HTML
 * @param {string} iconName - 图标名称 (如 'globe', 'code-2')
 * @param {object} options - 图标选项
 * @param {number} options.size - 图标大小 (默认 24)
 * @param {string} options.strokeWidth - 线条粗细 (默认 2)
 * @param {string} options.class - 额外的 CSS 类名
 * @returns {string} SVG HTML 字符串
 */
export function getIconSvg(iconName, options = {}) {
    const { size = 24, strokeWidth = 2, class: className = '' } = options;

    // 将 kebab-case 转换为 PascalCase (Lucide 内部使用)
    const pascalName = iconName
        .split('-')
        .map(part => part.charAt(0).toUpperCase() + part.slice(1))
        .join('');

    // Lucide ESM 导出的图标是一个 children 数组: [[tag, attrs], [tag, attrs], ...]
    const children = icons[pascalName];

    if (!children || !Array.isArray(children)) {
        console.warn(`[Icons] 未找到图标: ${iconName}`);
        return `<span class="inline-block w-6 h-6 text-center">?</span>`;
    }

    // 构建 SVG 属性
    const svgAttrs = {
        xmlns: "http://www.w3.org/2000/svg",
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        'stroke-width': strokeWidth,
        'stroke-linecap': "round",
        'stroke-linejoin': "round",
        class: `lucide lucide-${iconName} ${className}`.trim(),
    };

    const attrsString = Object.entries(svgAttrs)
        .map(([key, value]) => `${key}="${value}"`)
        .join(' ');

    // 渲染子元素
    const childrenString = children
        .map(([childTag, childAttrs]) => {
            const childAttrsString = Object.entries(childAttrs || {})
                .map(([key, value]) => `${key}="${value}"`)
                .join(' ');
            return `<${childTag} ${childAttrsString}/>`;
        })
        .join('');

    return `<svg ${attrsString}>${childrenString}</svg>`;
}

/**
 * 初始化页面上所有 data-lucide 属性的图标
 * 用于在 DOM 更新后批量渲染图标
 */
export function initIcons() {
    createIcons({
        icons,
        attrs: {
            'stroke-width': 2,
        },
    });
}
