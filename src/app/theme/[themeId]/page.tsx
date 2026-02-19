import { themeMetadata } from '@/data/attractions';
import ThemePageClient from './ThemePageClient';

// 告知 Next.js 静态导出时需要预渲染的所有主题路由
// 不对 themeId 编码，让 Next.js 用原始字符串建目录
// ESA 等静态托管服务会 URL-decode 请求路径后再匹配文件，保持一致
export async function generateStaticParams() {
    return Object.keys(themeMetadata).map((themeId) => ({
        themeId,
    }));
}

export default function ThemePage({ params }: { params: { themeId: string } }) {
    return <ThemePageClient themeId={params.themeId} />;
}
