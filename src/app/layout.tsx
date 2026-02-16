import type { Metadata } from 'next';
import '@/styles/globals.css';
import { HistoryProvider } from '@/context/HistoryContext';

export const metadata: Metadata = {
    title: '穗·史纪 - 广州历史文化脉络图谱',
    description:
        '基于地理位置的数字人文历史脉络图谱，探索广州四大历史主题：海上丝绸之路、创新文化、岭南文化、红色旅游。',
    keywords:
        '广州旅游,历史文化,海上丝绸之路,改革开放,岭南文化,红色旅游',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="zh-CN">
            <head>
                <meta charSet="utf-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
            </head>
            <body className="bg-[#0d0d0d] text-stone-200 font-sans scroll-smooth">
                <HistoryProvider>
                    {children}
                </HistoryProvider>
            </body>
        </html>
    );
}
