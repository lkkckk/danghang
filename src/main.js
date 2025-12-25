import './style.css';
import { navData } from './data/navData.js';
import { initClock, renderFooterYear } from './utils/helpers.js';
import { renderGrid } from './components/grid.js';
import { renderIconGallery } from './components/iconGallery.js';

/**
 * 应用初始化
 */
function init() {
    console.log('🚀 MyNav Dashboard 初始化中...');

    // 初始化时钟
    initClock();

    // 渲染导航网格
    renderGrid(navData);

    // 渲染图标库预览 (供用户选择)
    renderIconGallery();

    // 渲染页脚年份
    renderFooterYear();

    console.log('✅ MyNav Dashboard 加载完成！');
}


// DOM 加载完成后初始化应用
document.addEventListener('DOMContentLoaded', init);
