/**
 * 初始化时钟显示
 */
export function initClock() {
    const timeEl = document.getElementById('clock-time');
    const dateEl = document.getElementById('clock-date');

    function update() {
        const now = new Date();
        timeEl.textContent = now.toLocaleTimeString('en-GB', {
            hour: '2-digit',
            minute: '2-digit'
        });
        dateEl.textContent = now.toLocaleDateString('zh-CN', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    update();
    setInterval(update, 1000);
}

/**
 * 渲染页脚年份
 */
export function renderFooterYear() {
    document.getElementById('year').textContent = new Date().getFullYear();
}
