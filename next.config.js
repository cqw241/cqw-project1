/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export',       // 生成静态文件，适配 ESA Pages 静态托管
    trailingSlash: true,    // 使路由以 /index.html 形式导出，兼容多数静态托管
    reactStrictMode: true,
    images: {
        unoptimized: true,
    },
}

module.exports = nextConfig
