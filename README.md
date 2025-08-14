# 留学咨询服务网站

这是一个使用Next.js构建的留学咨询服务网站，支持多语言（中英文），可以轻松部署到Cloudflare Pages。

## 项目结构

```
study-abroad-website/
├── src/
│   ├── app/                 # Next.js app目录
│   │   ├── projects/        # 项目介绍页面
│   │   ├── mentors/         # 导师介绍页面
│   │   ├── students/        # 优秀学员页面
│   │   ├── services/        # 服务内容页面
│   │   ├── pricing/         # 价格说明页面
│   │   ├── layout.tsx       # 根布局文件
│   │   └── page.tsx         # 首页
│   ├── components/          # React组件
│   ├── lib/                 # 工具函数
│   └── styles/              # 全局样式
├── public/                  # 静态资源
│   └── locales/             # 多语言资源
│       ├── zh/              # 中文资源
│       └── en/              # 英文资源
├── next.config.js           # Next.js配置文件
├── next-i18next.config.js   # i18next配置文件
├── tailwind.config.js       # Tailwind CSS配置文件
├── postcss.config.js        # PostCSS配置文件
├── tsconfig.json            # TypeScript配置文件
├── package.json             # 项目依赖和脚本
└── README.md                # 项目说明文档
```

## 部署到Cloudflare Pages

### 自动部署（推荐）

1. 将代码推送到GitHub仓库
2. 登录Cloudflare Dashboard
3. 进入Pages部分，点击"Create a project"
4. 选择GitHub仓库
5. 配置以下设置：
   - Project name: study-abroad-website
   - Build command: `npm run build`
   - Build output directory: `.next`
6. 点击"Save and Deploy"

### 手动部署

1. 构建项目：
   ```bash
   npm run build
   ```

2. 使用Wrangler部署（需要安装Wrangler）：
   ```bash
   npm install -g wrangler
   wrangler pages deploy .next --project-name=study-abroad-website
   ```

## 本地开发

1. 安装依赖：
   ```bash
   npm install
   ```

2. 启动开发服务器：
   ```bash
   npm run dev
   ```

3. 在浏览器中访问 http://localhost:3000

## 内容更新指南

### 更新文本内容

1. 找到对应的页面文件：
   - 首页内容：`src/app/page.tsx`
   - 项目介绍：`src/app/projects/page.tsx`
   - 导师介绍：`src/app/mentors/page.tsx`
   - 优秀学员：`src/app/students/page.tsx`
   - 服务内容：`src/app/services/page.tsx`
   - 价格说明：`src/app/pricing/page.tsx`

2. 直接编辑页面文件中的文本内容

### 更新多语言内容

1. 找到语言资源文件：
   - 中文资源：`public/locales/zh/common.json`
   - 英文资源：`public/locales/en/common.json`

2. 编辑对应的JSON文件来更新多语言内容

### 添加新页面

1. 在`src/app/`目录下创建新的文件夹
2. 在新文件夹中创建`page.tsx`文件
3. 编写页面内容
4. 如果需要在导航中显示，更新首页的导航链接

### 更新样式

1. 全局样式在`src/app/globals.css`中
2. Tailwind CSS配置在`tailwind.config.js`中
3. 可以直接修改这些文件来调整样式

## 依赖管理

- 查看所有依赖：`package.json`
- 添加新依赖：`npm install [package-name]`
- 更新依赖：`npm update`

## 故障排除

### 构建失败

1. 检查是否有语法错误
2. 确保所有依赖已正确安装：
   ```bash
   npm install
   ```

### 页面无法访问

1. 检查路由配置是否正确
2. 确保页面文件名正确（`page.tsx`）

### 多语言不生效

1. 检查`next-i18next.config.js`配置
2. 确保语言资源文件存在且格式正确