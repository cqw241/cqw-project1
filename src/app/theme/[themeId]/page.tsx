import { themeMetadata, themeToSlug } from '@/data/attractions';
import ThemePageClient from './ThemePageClient';

// 用 URL 安全的 slug 作为路由参数，避免空格在不同静态托管平台的编/解码差异
// 例: 'Maritime Silk Road' → 'maritime-silk-road'
export async function generateStaticParams() {
    return Object.keys(themeMetadata).map((themeId) => ({
        themeId: themeToSlug(themeId),
    }));
}

export default function ThemePage({ params }: { params: { themeId: string } }) {
    return <ThemePageClient themeId={params.themeId} />;
}
