import { themeMetadata } from '@/data/attractions';
import ThemePageClient from './ThemePageClient';

// 告知 Next.js 静态导出时需要预渲染的所有主题路由
// themeId 在 URL 中以 encodeURIComponent 形式出现，需要保持一致
export async function generateStaticParams() {
    return Object.keys(themeMetadata).map((themeId) => ({
        themeId: encodeURIComponent(themeId),
    }));
}

export default function ThemePage({ params }: { params: { themeId: string } }) {
    return <ThemePageClient themeId={params.themeId} />;
}
