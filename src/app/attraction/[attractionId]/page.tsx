import { attractionsData } from '@/data/attractions';
import AttractionDetailClient from './AttractionDetailClient';

// 告知 Next.js 静态导出时需要预渲染的所有景点路由
export async function generateStaticParams() {
    return attractionsData.map((attraction) => ({
        attractionId: attraction.id,
    }));
}

export default function AttractionDetailPage({ params }: { params: { attractionId: string } }) {
    return <AttractionDetailClient attractionId={params.attractionId} />;
}
