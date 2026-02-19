'use client';

import React from 'react';
import { getAttractionsByTheme, themeMetadata } from '@/data/attractions';
import { HorizontalTimeFlow } from '@/components/theme/HorizontalTimeFlow';

interface Props {
    themeId: string;
}

export default function ThemePageClient({ themeId }: Props) {
    const decodedThemeId = decodeURIComponent(themeId);
    const theme = Object.keys(themeMetadata).find((key) => key === decodedThemeId);
    const attractions = getAttractionsByTheme(decodedThemeId);

    if (!theme || attractions.length === 0) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#0d0d0d]">
                <div className="text-center">
                    <h1 className="text-3xl font-bold font-serif text-amber-400">主题不存在</h1>
                    <a href="/" className="text-amber-600 hover:text-amber-500 mt-4 inline-block tracking-wider">
                        返回首页
                    </a>
                </div>
            </div>
        );
    }

    return (
        <HorizontalTimeFlow
            attractions={attractions}
            theme={decodedThemeId as any}
        />
    );
}
