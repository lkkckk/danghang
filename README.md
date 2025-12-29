# MyNav Dashboard
[GitHub Repository](https://github.com/lkkckk/danghang)

一个现代化的个人导航仪表盘，使用 Vite 构建。

## 🚀 特性

- ✨ 现代化的玻璃拟态设计
- 🎨 使用 Tailwind CSS 进行样式设计
- ⚡ Vite 驱动的快速开发体验
- 📱 完全响应式设计
- 🕐 实时时钟显示
- 🔗 分类导航链接管理

## 📦 项目结构

```
ui/
├── src/
│   ├── components/     # 组件模块
│   │   └── grid.js    # 网格渲染组件
│   ├── data/          # 数据模块
│   │   └── navData.js # 导航数据
│   ├── utils/         # 工具函数
│   │   └── helpers.js # 辅助函数
│   ├── main.js        # 应用入口
│   └── style.css      # 全局样式
├── index.html         # HTML 模板
├── package.json       # 项目配置
└── vite.config.js     # Vite 配置
```

## 🛠️ 开发

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

开发服务器将在 `http://localhost:3000` 启动。

### 构建生产版本

```bash
npm run build
```

构建产物将输出到 `dist/` 目录。

### 预览生产构建

```bash
npm run preview
```

## 📝 自定义导航链接

编辑 `src/data/navData.js` 文件来添加、修改或删除导航链接：

```javascript
export const navData = [
    {
        id: 'custom',
        title: '自定义分类',
        icon: '🎯',
        colorClass: 'text-blue-500 bg-blue-50',
        links: [
            { 
                name: '网站名称', 
                url: 'https://example.com', 
                desc: '网站描述' 
            },
            // 添加更多链接...
        ]
    },
    // 添加更多分类...
];
```

## 🎨 自定义样式

- 修改 `src/style.css` 来调整全局样式
- 修改 `index.html` 中的 Tailwind 配置来自定义主题

## 📦 部署到 Nginx

1. 构建生产版本：
   ```bash
   npm run build
   ```

2. 将 `dist/` 目录中的所有文件复制到 Nginx 的 web 根目录

3. Nginx 配置示例：
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       
       root /path/to/dist;
       index index.html;
       
       location / {
           try_files $uri $uri/ /index.html;
       }
   }
   ```

4. 重启 Nginx：
   ```bash
   nginx -s reload
   ```

## 📄 许可证

MIT License
