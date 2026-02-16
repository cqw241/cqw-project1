# 穗·史纪 (Canton Chronicles)

基于地理位置的数字人文历史脉络图谱，让每一次广州之旅都成为一次历史对话。

## 核心设计理念

### 三条铁律 (The "Professor's Razor")

1. **定性 > 信息** (Significance over Information)
   - 首屏必须回答"这个景点为什么不可替代？"
   - 禁止将门票、开放时间等琐碎信息放在核心区域
   - 首屏展示历史地位定性

2. **脉络 > 列表** (Context over List)
   - 所有景点隶属于某条"历史大动脉"
   - 基于因果关系的历史推荐，而非地理距离
   - 建立整体网络感

3. **结构 > 细节** (Structure over Detail)
   - 支持层级折叠，默认展示最关键的3-4个证据
   - 其余细节默认折叠
   - 提供更有结构、更富关联性的信息

## 页面架构

### Level 1: 灵魂定义 (Hero Section)
大字号 H1 + 高对比度背景，展示景点的国史级地位

### Level 2: 支撑细节 (Evidence Section)
卡片式布局，仅展示2-4条关键史实

### Level 3: 关联推荐 (Network Section)
可视化连线、节点图，展示景点间的历史关系

### Level 4: 附加信息 (Logistics Widget)
交通、距离、耗时信息，固定在页面底部

## 四大主题

### 1. 海上丝绸之路 (Maritime Silk Road)
从"官方祭祀"到"一口通商"，再到"现代港口"，见证广州两千年不衰商都的海洋基因。

**景点**:
- 西汉南越王宫博物馆 (宫廷消费)
- 南海神庙 (官方祭祀)
- 怀圣寺/光塔 (外来信仰)
- 十三行博物馆 (贸易繁荣)
- 沙面岛 (殖民转变)

### 2. 创新文化主题 (Innovation)
"广州模式"的精神图腾，象征广州从商贸向"产业与科技双轨创新"城市的转型。

**景点**:
- 白天鹅宾馆 (制度破冰)
- 开发区"开拓者"雕像 (产业腾飞)
- 天河CBD双子塔 (现代金融)
- 广州塔 (城市升级)

### 3. 岭南文化路线 (Lingnan Culture)
"岭南文化的根与魂"，通过建筑、园林、艺术展现完整文化图谱。

**景点**:
- 五仙观 (神话原点)
- 陈家祠 (宗族艺术)
- 余荫山房 (私家园林)
- 十香园 (画派摇篮)
- 粤剧艺术博物馆 (非遗守护)

### 4. 红色旅游路线 (Red Tourism)
"近代革命策源地"，从自发抗争到民主革命再到国共合作的完整历史进程。

**景点**:
- 三元里人民抗英斗争纪念馆 (民族觉醒)
- 黄花岗七十二烈士墓园 (壮烈牺牲)
- 中山纪念堂 (革命中心)
- 中共三大会址 (统一战线)
- 农讲所 (农民运动摇篮)
- 黄埔军校 (将帅摇篮)
- 广州起义纪念馆 (城市公社)

## 技术栈

- **框架**: Next.js 14 (React 18)
- **样式**: Tailwind CSS
- **动画**: Framer Motion
- **地图**: Mapbox GL JS (可选)
- **可视化**: D3.js (可选)
- **语言**: TypeScript

## 项目结构

```
穗-史纪/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # 根布局
│   │   ├── page.tsx            # 首页
│   │   ├── theme/[themeId]/    # 主题详情页
│   │   └── attraction/[id]/     # 景点详情页
│   ├── components/
│   │   ├── common/             # 通用组件
│   │   ├── home/               # 首页组件
│   │   ├── theme/              # 主题页组件
│   │   └── attraction/          # 景点详情组件
│   ├── data/
│   │   └── attractions.ts       # 景点数据
│   ├── types/
│   │   └── index.ts            # TypeScript类型定义
│   └── styles/
│       └── globals.css         # 全局样式
├── public/                      # 静态资源
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
├── next.config.js
└── README.md
```

## 快速开始

### 1. 安装依赖
```bash
cd 穗-史纪
npm install
```

### 2. 开发模式
```bash
npm run dev:clean
```

打开 [http://localhost:3000](http://localhost:3000) 查看结果。

### 3. 生产构建
```bash
npm run build
npm start
```

## 功能特性

✅ 四大历史主题入口
✅ 景点详情页（Level 1-4 完整架构）
✅ 历史关联推荐
✅ 响应式设计（桌面/平板/手机）
✅ 流畅动画和过渡效果
✅ 深色/浅色响应
✅ 性能优化（SSG/预加载）

## 设计规范

### 色彩方案
- **海上丝绸之路**: #1e5a96 (海蓝)
- **创新文化**: #2d5f8d (科技蓝)
- **岭南文化**: #8b7355 (青砖灰)
- **红色旅游**: #c41e3a (赤红)

### 字体
- **标题**: Georgia, Noto Serif SC (衬线体)
- **正文**: Helvetica Neue, Noto Sans SC (无衬线体)

### 间距和大小
- Hero Title: 3.5rem
- Section Title: 2.25rem
- Body Text: 1rem
- Small Text: 0.875rem

## 验收标准

- ✅ "一眼定性"测试：用户能否不滑动就理解景点历史地位
- ✅ "脉络连贯"测试：能否顺着推荐连续浏览3个景点并理解关联
- ✅ "信息降噪"测试：是否隐藏非必要细节，只保留关键建议

## 扩展方向

1. **地图集成**: 集成Mapbox，展示景点位置和路线
2. **知识图谱**: D3.js可视化历史关系网络
3. **用户位置**: 基于GPS的距离推荐
4. **多语言**: 支持英文、日文等
5. **音频导览**: 每个景点的专业解说
6. **360度全景**: 景点沉浸式体验

## 开发规范

### 命名约定
- 组件: PascalCase (e.g., AttractionCard.tsx)
- 文件: kebab-case (e.g., attraction-card.ts)
- 变量: camelCase (e.g., attractionId)

### 类型安全
- 所有组件使用TypeScript
- 导出清晰的接口定义
- Props类型：ComponentNameProps

### 性能
- 使用React.memo避免不必要重渲染
- 使用useMemo/useCallback优化计算
- 图片使用Next.js Image组件
- 代码分割和懒加载

## 许可证

MIT License

## 贡献指南

欢迎提交 Issue 和 Pull Request！

---

**致敬**: 本项目遵循教授的"三条铁律"设计理念，致力于打造去碎片化、有结构、有脉络的文化旅游体验。
