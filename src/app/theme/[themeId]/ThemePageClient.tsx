'use client';

import React from 'react';
import Link from 'next/link';
import { getAttractionsByTheme, themeMetadata, slugToTheme } from '@/data/attractions';
import { HorizontalTimeFlow } from '@/components/theme/HorizontalTimeFlow';

interface Props {
    themeId: string;
}

export default function ThemePageClient({ themeId }: Props) {
    // themeId 是 URL slug，需还原为原始主题 ID
    const resolvedThemeId = slugToTheme(themeId) ?? themeId;
    const theme = Object.keys(themeMetadata).find((key) => key === resolvedThemeId);
    const attractions = getAttractionsByTheme(resolvedThemeId);

    if (!theme || attractions.length === 0) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#0d0d0d]">
                <div className="text-center">
                    <h1 className="text-3xl font-bold font-serif text-amber-400">主题不存在</h1>
                    <Link href="/" className="text-amber-600 hover:text-amber-500 mt-4 inline-block tracking-wider">
                        返回首页
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <HorizontalTimeFlow
            attractions={attractions}
            theme={resolvedThemeId as any}
        />
    );
}
