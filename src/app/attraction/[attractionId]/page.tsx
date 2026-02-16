'use client';

import React, { useState } from 'react';
import { useParams } from 'next/navigation';
import { getAttractionById, themeMetadata } from '@/data/attractions';
import { getThemeVisual } from '@/config/themeVisuals';
import {
    AttractionHeader,
    EvidenceSection,
    ConnectionsNetwork,
} from '@/components/attraction/AttractionCard';
import { WitnessHistoryButton } from '@/components/attraction/WitnessHistoryButton';
import { LogisticsWidget } from '@/components/common/index';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function AttractionDetailPage() {
    const params = useParams();
    const attractionId = params.attractionId as string;
    const attraction = getAttractionById(attractionId);
    const [logisticsExpanded, setLogisticsExpanded] = useState(false);

    if (!attraction) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#0d0d0d]">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center"
                >
                    <div
                        className="w-20 h-20 mx-auto mb-8 border-2 border-amber-600/30 flex items-center justify-center"
                        style={{ boxShadow: '0 0 30px rgba(212,175,55,0.1)' }}
                    >
                        <span className="text-3xl text-amber-600/50">?</span>
                    </div>
                    <h1 className="text-3xl font-serif font-bold text-amber-400 mb-4">景点不存在</h1>
                    <p className="text-amber-100/50 mb-8">该景点可能已被移除或地址有误</p>
                    <Link
                        href="/"
                        className="inline-flex items-center gap-3 px-6 py-3 border border-amber-600/50 text-amber-400 text-sm font-medium hover:bg-amber-600/10 transition-colors"
                        style={{ boxShadow: '0 0 20px rgba(212,175,55,0.1)' }}
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                        返回首页
                    </Link>
                </motion.div>
            </div>
        );
    }

    const metadata = themeMetadata[attraction.theme];
    const visual = getThemeVisual(attraction.theme);

    return (
        <div className="min-h-screen pb-32" style={{ background: visual.atmosphere }}>
            {/* Level 1: 灵魂定义 - 英雄区 */}
            <AttractionHeader attraction={attraction} />

            {/* Level 2: 历史证据 - 支撑细节 */}
            <EvidenceSection
                details={attraction.supporting_details}
                theme={attraction.theme}
            />

            {/* Level 3: 见证历史 - 点亮按钮 */}
            <WitnessHistoryButton
                attractionId={attraction.id}
                attractionName={attraction.name}
                theme={attraction.theme}
            />

            {/* Level 4: 关联推荐 - 历史网络 */}
            <ConnectionsNetwork attraction={attraction} />

            {/* Level 5: 出行信息 - 极简物流 */}
            <LogisticsWidget
                transport={attraction.location.transport}
                address={attraction.location.address}
                distance={Math.random() * 10}
                expanded={logisticsExpanded}
                onToggle={() => setLogisticsExpanded(!logisticsExpanded)}
            />

            {/* 返回按钮 - 悬浮 */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="fixed top-6 left-6 z-50"
            >
                <Link
                    href={`/theme/${encodeURIComponent(attraction.theme)}`}
                    className="inline-flex items-center gap-3 px-5 py-3 text-sm font-medium group transition-all"
                    style={{
                        background: `linear-gradient(135deg, ${visual.atmosphere}f0 0%, ${visual.atmosphere}cc 100%)`,
                        border: `1px solid ${visual.accent}30`,
                        color: visual.accent,
                        boxShadow: `0 10px 30px rgba(0,0,0,0.3), 0 0 15px ${visual.glowRgba}`,
                    }}
                >
                    <svg
                        className="w-4 h-4 group-hover:-translate-x-1 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M15 19l-7-7 7-7"
                        />
                    </svg>
                    <span className="tracking-wider">返回{metadata.displayName}</span>
                </Link>
            </motion.div>
        </div>
    );
}
