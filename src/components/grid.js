import { getIconSvg } from '../utils/icons.js';

/**
 * 将 Tailwind 颜色类转换为十六进制颜色值
 * @param {string} classes - Tailwind 颜色类名
 * @returns {string} 十六进制颜色值
 */
function getTailwindColorHex(classes) {
    if (classes.includes('blue')) return '#3b82f6';
    if (classes.includes('emerald')) return '#10b981';
    if (classes.includes('purple')) return '#a855f7';
    if (classes.includes('rose')) return '#f43f5e';
    if (classes.includes('amber')) return '#f59e0b';
    if (classes.includes('cyan')) return '#06b6d4';
    return '#64748b';
}

/**
 * 渲染导航卡片网格
 * @param {Array} navData - 导航数据数组
 */
export function renderGrid(navData) {
    const grid = document.getElementById('category-grid');
    let html = '';

    navData.forEach(cat => {
        // 生成链接 HTML
        const linksHtml = cat.links.map(link => `
            <a href="${link.url}" target="_blank" rel="noopener noreferrer" 
               class="link-item flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-slate-50/80 transition-all duration-200 group/link relative overflow-hidden"
               title="${link.desc}">
                
                <!-- 首字母头像 -->
                <div class="link-avatar w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold text-white shadow-sm opacity-90 group-hover/link:opacity-100 group-hover/link:scale-110 transition-all duration-300"
                     style="background-color: ${getTailwindColorHex(cat.colorClass)}">
                    ${link.name.charAt(0).toUpperCase()}
                </div>
                
                <span class="text-sm font-semibold text-slate-700 group-hover/link:text-blue-600 transition-colors whitespace-nowrap">
                    ${link.name}
                </span>

                <!-- 悬停箭头指示器 -->
                <span class="text-slate-300 opacity-0 group-hover/link:opacity-100 transition-opacity text-xs ml-1">
                    ↗
                </span>
            </a>
        `).join('');

        // 生成 Lucide 图标 SVG
        const iconSvg = getIconSvg(cat.icon, { size: 20, strokeWidth: 2 });

        // 生成卡片 HTML
        html += `
            <div class="glass-card gradient-border card-animate rounded-2xl p-5 flex flex-col transition-all duration-300">
                <div class="divider flex items-center gap-3 mb-4 pb-3 border-b border-slate-100">
                    <div class="icon-container w-10 h-10 rounded-xl flex items-center justify-center ${cat.colorClass}">
                        ${iconSvg}
                    </div>
                    <h3 class="category-title font-bold text-lg tracking-tight">${cat.title}</h3>
                </div>
                <div class="flex flex-wrap gap-2">
                    ${linksHtml}
                </div>
            </div>
        `;
    });

    grid.innerHTML = html;
}

