# 部署到阿里云 ESA Pages

本项目已配置为 Next.js 静态导出模式，可直接部署到阿里云
**边缘安全加速（ESA）Pages** 服务，无需服务器，国内访问速度快。

---

## 构建方式说明

| 配置项 | 值 |
|--------|-----|
| 构建命令 | `npm run build` |
| 输出目录 | `out` |
| Node.js 版本 | 18.x 或以上 |

执行 `npm run build` 后，所有页面会被静态预渲染到 `out/` 目录，
共包含：首页、21个景点详情页、4个主题时间轴页。

---

## 方式一：通过控制台 + Git 仓库自动部署（推荐）

### 前提
- 代码已推送到 GitHub / GitLab / Gitee 等 Git 平台
- 已开通阿里云 ESA 服务

### 步骤

1. **登录 [阿里云 ESA 控制台](https://esa.console.aliyun.com/)**

2. 在左侧菜单选择 **Pages** → **创建项目**

3. 选择 **连接 Git 仓库**，授权并选择本仓库

4. 配置构建参数：

   ```
   框架预设:     Next.js（或选"无框架 / 自定义"）
   构建命令:     npm run build
   构建输出目录: out
   Node.js 版本: 18
   ```

5. 点击 **保存并部署**，等待约 1-2 分钟完成首次构建

6. 构建成功后会分配一个 `*.esa.run` 子域名，也可绑定自定义域名

7. 后续每次 `git push` 自动触发重新构建部署

---

## 方式二：手动上传静态文件

适合不想连 Git 的场景。

```bash
# 1. 本地构建
npm run build

# 2. out/ 目录就是要上传的全部内容
ls out/
```

然后在 **ESA Pages 控制台** → **创建项目** → **直接上传** → 
上传 `out/` 目录下的所有文件。

---

## 方式三：使用 ESA CLI 命令行部署

```bash
# 安装阿里云 CLI（如已安装可跳过）
npm install -g @alicloud/cli

# 配置 AccessKey（首次使用需要）
aliyun configure

# 构建项目
npm run build

# 部署到 ESA Pages（示例，具体命令以官方文档为准）
aliyun esa CreatePage --region cn-hangzhou \
  --ProjectName canton-chronicles \
  --OutputDir ./out
```

> 注意：ESA CLI 具体命令请参考
> [官方文档](https://help.aliyun.com/zh/esa/)

---

## 自定义域名绑定（国内访问）

1. 在 ESA Pages 项目设置中，点击 **自定义域名** → **添加域名**
2. 填写你的域名（如 `guangzhou.example.com`）
3. 按提示在 DNS 解析商处添加 **CNAME 记录**，指向 ESA 分配的边缘地址
4. 等待 DNS 生效（通常几分钟~1小时）

> **ICP 备案要求**：若使用 `.cn` 域名或面向中国大陆用户，
> 域名需完成 ICP 备案，否则 ESA 可能拒绝绑定。

---

## 项目技术说明

- **框架**: Next.js 14，全部页面为客户端渲染（`'use client'`）
- **静态导出**: `output: 'export'` + `trailingSlash: true`
- **动态路由**: 已通过 `generateStaticParams` 预生成所有景点和主题路由
- **构建产物**: 纯 HTML/CSS/JS 静态文件，无需 Node.js 运行时
- **依赖外部服务**: Mapbox GL（地图）—— 国内访问可能受限，如需完整功能
  建议替换为高德地图/腾讯地图 SDK

---

## 常见问题

**Q: 构建后某些页面显示 404？**  
A: 确保 ESA Pages 的 "错误页面" 设置为 `404.html`，本项目已自动生成该文件。

**Q: 图片加载慢？**  
A: 将 `public/images/` 中的图片上传至阿里云 OSS，
并在代码中替换为 OSS CDN 地址，可大幅提升加载速度。

**Q: Mapbox 地图加载失败？**  
A: Mapbox 服务器在境外，国内网络可能无法访问。
可考虑替换为 [高德地图 JS API](https://lbs.amap.com/) 或
[腾讯地图 JavaScript API GL](https://lbs.qq.com/)。
