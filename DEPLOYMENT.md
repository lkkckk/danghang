# 部署指南

## 📦 构建步骤

### 1. 安装依赖
```bash
npm install
```

### 2. 构建生产版本
```bash
npm run build
```

构建完成后，所有静态文件将输出到 `dist/` 目录。

## 🚀 部署到 Nginx

### 方案一：独立域名/端口部署

如果你想在独立的域名或端口上运行这个项目：

**Nginx 配置示例：**
```nginx
server {
    listen 8080;  # 使用不同的端口
    server_name localhost;
    
    root F:/daohang/ui/dist;  # 指向构建产物目录
    index index.html;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # 启用 gzip 压缩
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
}
```

### 方案二：子路径部署

如果你想将项目部署在现有网站的子路径下（例如 `http://yourdomain.com/nav/`）：

**1. 修改 `vite.config.js`：**
```javascript
export default defineConfig({
  base: '/nav/',  // 修改为你的子路径
  // ... 其他配置
})
```

**2. 重新构建：**
```bash
npm run build
```

**3. Nginx 配置示例：**
```nginx
server {
    listen 80;
    server_name yourdomain.com;
    
    # 你的主项目配置
    location / {
        root /path/to/your/main/project;
        index index.html;
    }
    
    # MyNav Dashboard 子路径
    location /nav/ {
        alias F:/daohang/ui/dist/;
        try_files $uri $uri/ /nav/index.html;
    }
}
```

### 方案三：复制到现有项目目录

如果你想将构建产物复制到现有 Nginx 项目的某个子目录：

```bash
# 构建项目
npm run build

# 复制到 Nginx 目录（Windows PowerShell）
Copy-Item -Path "dist\*" -Destination "C:\nginx\html\nav\" -Recurse -Force

# 或使用 xcopy（Windows CMD）
xcopy /E /I /Y dist\* C:\nginx\html\nav\
```

## 🔄 重启 Nginx

修改配置后，重启 Nginx 使配置生效：

```bash
# 测试配置文件
nginx -t

# 重新加载配置
nginx -s reload

# 或完全重启
nginx -s stop
nginx
```

## 🌐 访问应用

根据你的部署方式访问：

- **独立端口**：`http://localhost:8080`
- **子路径**：`http://yourdomain.com/nav/`
- **主域名**：`http://yourdomain.com`

## 📝 注意事项

1. **路径问题**：确保 Nginx 配置中的路径使用正确的斜杠（Windows 下也可以使用 `/`）
2. **权限问题**：确保 Nginx 进程有权限读取 `dist/` 目录
3. **缓存问题**：部署后如果看不到更新，清除浏览器缓存或使用 Ctrl+F5 强制刷新
4. **HTTPS**：生产环境建议配置 SSL 证书

## 🔧 故障排查

### 页面 404
- 检查 Nginx 的 `root` 或 `alias` 路径是否正确
- 检查 `try_files` 配置是否正确

### 样式/脚本加载失败
- 检查 `base` 配置是否与实际部署路径匹配
- 检查浏览器控制台的错误信息

### 页面空白
- 打开浏览器控制台查看 JavaScript 错误
- 检查 `index.html` 是否正确加载

## 📊 性能优化建议

在 Nginx 配置中添加以下优化：

```nginx
# 启用 gzip 压缩
gzip on;
gzip_vary on;
gzip_min_length 1024;
gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/json;

# 设置静态资源缓存
location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```
