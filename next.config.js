/** @type {import('next').NextConfig} */
const nextConfig = {
    basePath: process.env.NEXT_PUBLIC_BASE_PATH || '',
    output: 'export',       // 生成静态文件，适配 ESA Pages 静态托管
    trailingSlash: true,    // 使路由以 /index.html 形式导出，兼容多数静态托管
    reactStrictMode: true,
    images: {
        unoptimized: true,
    },
}

module.exports = nextConfig
