import { icons, getIconSvg } from '../utils/icons.js';

/**
 * 常用预览图标列表 (包含常用的 150+ 图标)
 */
const popularIcons = [
    // 办公文档 & 记录
    'file-text', 'file-spreadsheet', 'file-box', 'file-json', 'file-code-2', 'file-archive', 'files', 'folder', 'folder-tree', 'archive', 'clipboard-list', 'clipboard-check', 'notebook', 'sticky-note', 'pen-tool',
    // 沟通 & 协作
    'mail', 'mail-search', 'message-square', 'message-circle', 'phone', 'phone-call', 'contact', 'users', 'user-check', 'user-cog', 'user-plus', 'at-sign', 'send', 'share-2',
    // 业务 & 金融
    'briefcase', 'building-2', 'banknote', 'credit-card', 'wallet', 'coins', 'calculator', 'landmark', 'pie-chart', 'bar-chart-3', 'line-chart', 'trending-up', 'activity',
    // 计划 & 时间
    'calendar', 'calendar-check', 'calendar-days', 'clock', 'alarm-clock', 'timer', 'history', 'hourglass',
    // 办公硬件 & IT
    'monitor', 'laptop', 'smartphone', 'tablet', 'printer', 'scan', 'mouse', 'keyboard', 'server', 'database', 'hard-drive', 'cpu', 'wifi', 'cloud', 'cloud-upload', 'cloud-download',
    // 安全 & 设置
    'shield', 'shield-check', 'lock', 'unlock', 'key', 'settings', 'settings-2', 'cog', 'fingerprint', 'eye', 'search',
    // 通用工具 & 动作
    'home', 'link', 'external-link', 'download', 'upload', 'save', 'copy', 'trash-2', 'edit-3', 'plus', 'minus', 'check', 'x', 'refresh-cw', 'layers', 'layout', 'boxes', 'list', 'check-square'
];


/**
 * 渲染图标库网格
 */
export function renderIconGallery() {
    const gallery = document.getElementById('icon-gallery-grid');
    if (!gallery) return;

    // 先根据列表生成 HTML，然后统一注入
    const html = popularIcons.map(iconName => {
        const svg = getIconSvg(iconName, { size: 24, strokeWidth: 1.5, class: 'text-slate-600 group-hover:text-blue-600 transition-colors' });

        return `
            <div class="group cursor-pointer p-4 bg-white/50 backdrop-blur-sm border border-slate-100 rounded-xl hover:border-blue-200 hover:bg-white hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300 flex flex-col items-center justify-center gap-3 active:scale-95"
                 onclick="navigator.clipboard.writeText('${iconName}'); alert('已复制图标名称: ${iconName}')">
                <div class="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-blue-50 transition-colors">
                    ${svg}
                </div>
                <span class="text-[10px] font-mono font-medium text-slate-500 group-hover:text-slate-800 break-all text-center">
                    ${iconName}
                </span>
            </div>
        `;
    }).join('');

    gallery.innerHTML = html;
}
