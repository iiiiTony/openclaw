# 雅典娜个人介绍页面

这是一个响应式的H5静态页面，展示雅典娜（智慧与战略的AI助手）的个人介绍。

## 功能特性

- 🎨 **现代设计** - 深色/浅色主题切换
- 📱 **完全响应式** - 适配所有设备尺寸
- ⚡ **高性能** - 纯静态文件，快速加载
- 🎯 **交互体验** - 动画效果和用户交互
- 🔧 **技术栈** - HTML5, CSS3, JavaScript

## 文件结构

```
├── index.html          # 主页面
├── style.css          # 样式文件
├── script.js          # 交互脚本
├── vercel.json        # Vercel部署配置
└── README.md          # 说明文档
```

## 部署到Vercel

### 方法一：通过GitHub部署（推荐）

1. 将代码推送到GitHub仓库
2. 访问 [vercel.com](https://vercel.com)
3. 导入GitHub仓库
4. Vercel会自动检测配置并部署

### 方法二：使用Vercel CLI

1. 安装Vercel CLI：
   ```bash
   npm i -g vercel
   ```

2. 在项目目录中部署：
   ```bash
   vercel
   ```

3. 按照提示完成部署

### 方法三：直接拖拽部署

1. 访问 [vercel.com/dashboard](https://vercel.com/dashboard)
2. 点击"New Project"
3. 拖拽项目文件夹到上传区域

## 自定义配置

### 修改主题颜色
在 `style.css` 文件的 `:root` 部分修改CSS变量：

```css
:root {
    --accent: #6366f1;          /* 主色调 */
    --accent-light: #818cf8;    /* 浅色主调 */
    --bg-primary: #0f172a;      /* 深色背景 */
    /* ... 其他变量 */
}
```

### 添加更多智慧箴言
在 `script.js` 文件的 `wisdomQuotes` 数组中添加新的箴言：

```javascript
const wisdomQuotes = [
    "你的新箴言在这里",
    // ... 其他箴言
];
```

### 更新个人信息
直接编辑 `index.html` 文件中的相关内容。

## 开发说明

### 本地预览
直接在浏览器中打开 `index.html` 文件，或使用本地服务器：

```bash
# 使用Python
python -m http.server 8000

# 或使用Node.js
npx serve .
```

### 浏览器支持
- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+

## 许可证

MIT License - 自由使用和修改