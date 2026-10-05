# 穗·史纪（Canton Chronicles）

基于地理位置的数字人文历史脉络图谱：以“定性优于信息、脉络优于列表、结构优于细节”为设计原则，把广州的历史主题、景点与它们之间的关系组织成可阅读、可探索的叙事网络。

## 功能概览

- 首页：四大历史主题入口与设计理念说明
- 主题页：主题时间轴/脉络概览 + 主题下景点列表
- 景点详情页：
  - Level 1：核心定性（灵魂定义）
  - Level 2：支撑细节（证据）
  - Level 3：历史关联（推荐下一站与关联网络）
  - Level 4：出行信息（交通/地址等）

## 技术栈

- Next.js 14（App Router）+ React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- D3（可视化/布局辅助）
- Mapbox GL（地图能力，国内网络可能受限）

## 快速开始

### 环境要求

- Node.js 18+（建议）
- npm

### 安装依赖

```bash
npm install
```

### 开发启动

```bash
npm run dev
```

浏览器访问：<http://localhost:3000>

### 常用脚本

```bash
# 生产构建
npm run build

# 启动生产服务器（需先 build）
npm run start

# 代码检查
npm run lint
```

## 目录结构

```text
src/
  app/                 # Next.js App Router 路由
    page.tsx           # 首页
    theme/[themeId]/   # 主题页
    attraction/[attractionId]/ # 景点详情页
  components/          # 组件
    home/              # 首页组件
    theme/             # 主题页组件（时间轴等）
    attraction/        # 景点详情页组件
    common/            # 通用组件
  data/                # 景点数据与主题元数据
  types/               # TypeScript 类型
  styles/              # 全局样式
public/                # 静态资源
```

## 数据与模型

项目的核心数据在：`src/data/attractions.ts`。

### Attraction（景点）关键字段（节选）

```ts
interface Attraction {
  id: string;
  name: string;
  theme: string;
  timeline_order: number; // 在主题时间轴中的顺序
  core_value: string; // “一句话灵魂定义/核心定性”
  historical_status?: {
    guangzhou?: string;
    china?: string;
    world?: string;
  };
  location: {
    address: string;
    transport: string;
    coordinates?: [number, number];
  };
  supporting_details: string[];
  connections: Connection[];
}
```

### Connection（关联）关键字段（节选）

```ts
interface Connection {
  target_id: string;
  target_name: string;
  relation_type: string;
  description: string;
  is_primary_next?: boolean; // 是否为“最推荐的下一站”
}
```

## 部署（阿里云 ESA Pages）

本项目已配置为 Next.js 静态导出模式，构建后会输出到 `out/` 目录，可直接部署到阿里云 ESA Pages。

### 关键配置

- 构建命令：`npm run build`
- 输出目录：`out`
- Node.js：18+（ESA 构建环境）

更详细步骤见：`DEPLOY-ESA.md`。

## 常见问题

### Mapbox 地图加载失败

Mapbox 服务在境外，国内网络可能无法访问。若需要稳定地图能力，建议替换为高德/腾讯地图 SDK。

### 构建后页面 404

部署平台需要正确识别静态站点的 `404.html`。ESA Pages 一般可自动处理；如遇问题请检查 Pages 的错误页设置。

## 相关文档

- 项目启动说明：`SETUP.md`
- UI/UX 设计规范：`DESIGN.md`
- 部署到 ESA Pages：`DEPLOY-ESA.md`

## License

如仓库未单独声明 License，默认保留所有权利（All rights reserved）。如你希望开源发布，请补充相应的许可证文件。

## GitHub Pages

访问地址：https://cqw241.github.io/cqw-project1/

推送到 `main` 后，GitHub Actions 自动构建并发布 `out/`。工作流通过 `NEXT_PUBLIC_BASE_PATH=/cqw-project1` 适配仓库路径；本地开发和其他根路径托管默认不设置此变量。
