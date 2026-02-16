# 项目启动指南

## 环境要求

- Node.js 16+ 或 18+
- npm 或 yarn
- Git

## 项目结构说明

```
穗-史纪/  (主项目目录)
├── src/              # 源代码
│   ├── app/         # Next.js App Router 路由
│   ├── components/  # React 组件
│   ├── data/        # 景点数据和配置
│   ├── types/       # TypeScript 类型定义
│   └── styles/      # 全局样式
├── public/          # 静态资源
├── package.json     # 项目依赖配置
├── tsconfig.json    # TypeScript 配置
├── tailwind.config.ts    # Tailwind CSS 配置
├── postcss.config.js     # PostCSS 配置
├── next.config.js   # Next.js 配置
├── .eslintrc.json   # ESLint 配置
└── README.md        # 项目说明
```

## 安装步骤

### 1. 进入项目目录
```bash
cd 穗-史纪
```

### 2. 安装依赖
```bash
npm install
# 或使用 yarn
yarn install
```

### 3. 启动开发服务器
```bash
npm run dev
# 或使用 yarn
yarn dev
```

### 4. 打开浏览器
访问 [http://localhost:3000](http://localhost:3000)

## 可用命令

### 开发模式
```bash
npm run dev
```
- 启动热重载开发服务器
- 代码改动会自动刷新浏览器

### 生产构建
```bash
npm run build
```
- 为生产环境优化代码
- 生成 `.next/` 目录

### 启动生产服务器
```bash
npm start
```
- 需要先执行 `npm run build`
- 运行优化后的生产版本

### 代码检查
```bash
npm run lint
```
- 检查代码质量
- 使用 ESLint

## 项目特点

### ✨ 核心功能

1. **首页 (/)** 
   - 展示四大历史主题入口
   - 视差滚动和动画效果
   - 设计理念说明

2. **主题页 (/theme/[themeId])**
   - 该主题下所有景点列表
   - 景点按关联度排序
   - 主题脉络概览

3. **景点详情页 (/attraction/[attractionId])**
   - Level 1: 历史定性（灵魂定义）
   - Level 2: 支撑细节（证据）
   - Level 3: 关联推荐（历史网络）
   - Level 4: 出行信息（附加）

### 🎨 设计特色

- **新中式极简风格**: 大量留白，清晰的视觉层级
- **主题色彩**: 每个主题有独特的配色
- **流畅动画**: Framer Motion 提供的过渡效果
- **响应式设计**: 完美适配各种屏幕尺寸

### 🚀 技术优势

- **Next.js 14**: App Router、SSG、SSR、API Routes
- **TypeScript**: 类型安全的开发体验
- **Tailwind CSS**: 快速、灵活的样式系统
- **Framer Motion**: 高性能的动画库
- **性能优化**: 代码分割、图片优化、预加载

## 文件说明

### 数据文件 (`src/data/attractions.ts`)

包含：
- `themeMetadata`: 四大主题的元数据
- `attractionsData`: 所有景点的详细信息
- `getAttractionsByTheme()`: 按主题获取景点
- `getAttractionById()`: 获取单个景点

### 组件文件

#### 通用组件 (`src/components/common/`)
- `ThemeBadge`: 主题标签
- `HeroTitle`: 大标题
- `SectionTitle`: 章节标题
- `EvidenceCard`: 证据卡片
- `LogisticsWidget`: 出行信息部件

#### 首页组件 (`src/components/home/`)
- `ThemeGateway`: 主题入口网关

#### 主题页组件 (`src/components/theme/`)
- `ThemeAttractionsList`: 主题景点列表

#### 景点组件 (`src/components/attraction/`)
- `AttractionHeader`: 景点头部
- `EvidenceSection`: 证据部分
- `ConnectionCard`: 关联卡片
- `ConnectionsNetwork`: 关联网络

### 页面文件

- `src/app/page.tsx`: 首页
- `src/app/theme/[themeId]/page.tsx`: 主题详情页
- `src/app/attraction/[attractionId]/page.tsx`: 景点详情页
- `src/app/layout.tsx`: 根布局

## 数据结构

### Attraction（景点）
```typescript
interface Attraction {
  id: string;                    // 景点唯一ID
  name: string;                  // 景点名称
  theme: Theme;                  // 主题
  location: {
    address: string;             // 地址
    transport: string;           // 交通建议
    coordinates?: [number, number]; // 坐标 [lng, lat]
  };
  historical_significance: string; // 历史定性
  supporting_details: string[];  // 支撑细节（2-4条）
  connections: Connection[];     // 关联景点
}
```

### Connection（关联）
```typescript
interface Connection {
  target_id: string;             // 目标景点ID
  target_name: string;           // 目标景点名称
  relation_type: RelationType;   // 关系类型
  description: string;           // 关系描述
}
```

## 主题列表

1. **Maritime Silk Road** (海上丝绸之路)
   - 5处景点
   - 色彩: #1e5a96 (海蓝)

2. **Innovation** (创新文化)
   - 4处景点
   - 色彩: #2d5f8d (科技蓝)

3. **Lingnan Culture** (岭南文化)
   - 5处景点
   - 色彩: #8b7355 (青砖灰)

4. **Red Tourism** (红色旅游)
   - 7处景点
   - 色彩: #c41e3a (赤红)

## 常见问题

### Q: 如何修改景点数据？
A: 编辑 `src/data/attractions.ts` 中的 `attractionsData` 数组

### Q: 如何添加新景点？
A: 在 `attractionsData` 中添加新的 `Attraction` 对象

### Q: 如何修改样式？
A: 
- Tailwind: 修改 `tailwind.config.ts`
- 全局: 编辑 `src/styles/globals.css`
- 组件: 使用 Tailwind class 或 CSS Module

### Q: 如何部署？
A: 
```bash
npm run build
npm start
```
然后部署 `.next` 目录或使用 Vercel

### Q: 浏览器显示空白？
A: 检查浏览器控制台是否有错误，运行 `npm run build` 验证

## 调试技巧

### 查看数据
在浏览器控制台中：
```javascript
// 查看所有景点
fetch('/api/attractions').then(r => r.json())
```

### 启用详细日志
在 `.env.local` 中添加：
```
NEXT_PUBLIC_DEBUG=true
```

## 性能优化

- 使用 Next.js Image 处理图片
- 启用 gzip 压缩
- 使用 CDN 加速
- 预加载关键资源

## 浏览器支持

- Chrome/Edge (最新两个版本)
- Firefox (最新两个版本)
- Safari 12+
- iOS Safari 12+

## 联系方式

有问题或建议？请提交 Issue 或 Pull Request。

---

祝您有一个愉快的开发体验！🎉
