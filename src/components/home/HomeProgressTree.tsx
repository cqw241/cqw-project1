'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { attractionsData, themeMetadata } from '@/data/attractions';
import { Theme } from '@/types';
import { useHistory } from '@/context/HistoryContext';
import { getThemeVisual } from '@/config/themeVisuals';

type BranchConfig = {
    id: Theme;
    label: string;
    guidePath: string;
    maskStrokes: Array<{ d: string; width: number }>;
    completionStrokeWidth: number;
    endpoint: { x: number; y: number };
    endpointRadius: number;
};

const CANVAS_WIDTH = 1365;
const CANVAS_HEIGHT = 768;

const branchConfigs: BranchConfig[] = [
    {
        id: 'Red Tourism',
        label: '',
        guidePath: 'M682 384 C 615 312, 500 225, 355 142',
        maskStrokes: [
            { d: 'M682 384 C 622 320, 520 240, 400 172 C 365 152, 345 145, 330 142', width: 165 },
            { d: 'M682 384 C 610 300, 490 210, 350 130 C 300 108, 242 90, 175 80', width: 112 },
            { d: 'M675 388 C 586 330, 468 255, 330 212 C 282 198, 236 186, 180 176', width: 98 },
        ],
        completionStrokeWidth: 264,
        endpoint: { x: 340, y: 145 },
        endpointRadius: 56,
    },
    {
        id: 'Innovation',
        label: '',
        guidePath: 'M682 384 C 785 305, 928 226, 1072 174',
        maskStrokes: [
            { d: 'M682 384 C 760 320, 885 252, 1030 198 C 1082 178, 1128 162, 1168 145', width: 172 },
            { d: 'M682 384 C 806 318, 955 280, 1110 260 C 1160 252, 1218 250, 1290 262', width: 122 },
            { d: 'M686 378 C 792 288, 934 198, 1102 120 C 1162 95, 1218 74, 1272 58', width: 108 },
        ],
        completionStrokeWidth: 276,
        endpoint: { x: 1080, y: 170 },
        endpointRadius: 58,
    },
    {
        id: 'Maritime Silk Road',
        label: '',
        guidePath: 'M682 384 C 592 448, 455 552, 302 620',
        maskStrokes: [
            { d: 'M682 384 C 618 430, 522 502, 402 572 C 350 602, 302 622, 246 646', width: 186 },
            { d: 'M682 384 C 592 442, 470 518, 346 558 C 292 576, 234 590, 160 607', width: 132 },
            { d: 'M678 390 C 560 470, 420 562, 282 644 C 220 678, 168 702, 112 724', width: 116 },
        ],
        completionStrokeWidth: 292,
        endpoint: { x: 285, y: 612 },
        endpointRadius: 62,
    },
    {
        id: 'Lingnan Culture',
        label: '',
        guidePath: 'M682 384 C 780 468, 922 552, 1065 623',
        maskStrokes: [
            { d: 'M682 384 C 752 445, 862 525, 1000 612 C 1058 648, 1115 680, 1178 716', width: 176 },
            { d: 'M682 384 C 802 452, 948 508, 1098 542 C 1162 558, 1226 568, 1298 578', width: 130 },
            { d: 'M686 388 C 788 472, 930 574, 1088 658 C 1146 688, 1200 712, 1254 736', width: 114 },
        ],
        completionStrokeWidth: 282,
        endpoint: { x: 1070, y: 620 },
        endpointRadius: 58,
    },
];

function getThemeProgress(theme: Theme, witnessedIds: Set<string>) {
    const themeAttractions = attractionsData.filter((item) => item.theme === theme);
    const witnessedCount = themeAttractions.filter((item) => witnessedIds.has(item.id)).length;
    const totalCount = themeAttractions.length;
    const progress = totalCount === 0 ? 0 : witnessedCount / totalCount;

    return {
        progress,
        witnessedCount,
        totalCount,
    };
}

export function HomeProgressTree() {
    const { visitedAttractions } = useHistory();

    const progressByTheme = useMemo(() => {
        return branchConfigs.reduce<Record<Theme, { progress: number; witnessedCount: number; totalCount: number }>>(
            (accumulator, branch) => {
                accumulator[branch.id] = getThemeProgress(branch.id, visitedAttractions);
                return accumulator;
            },
            {} as Record<Theme, { progress: number; witnessedCount: number; totalCount: number }>
        );
    }, [visitedAttractions]);

    const isAllThemesComplete = useMemo(() => {
        return branchConfigs.every((branch) => progressByTheme[branch.id].progress >= 1);
    }, [progressByTheme]);

    return (
        <div className="imperial-frame relative w-full overflow-hidden bg-[#0a0a0a]">
            <div className="imperial-frame-corner imperial-frame-corner-tl" />
            <div className="imperial-frame-corner imperial-frame-corner-tr" />
            <div className="imperial-frame-corner imperial-frame-corner-bl" />
            <div className="imperial-frame-corner imperial-frame-corner-br" />
            <svg viewBox={`0 0 ${CANVAS_WIDTH} ${CANVAS_HEIGHT}`} className="w-full h-auto relative z-10">
                <defs>
                    <filter id="tree-grayscale">
                        <feColorMatrix
                            type="matrix"
                            values="0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0 0 0 1 0"
                        />
                    </filter>
                    {branchConfigs.map((branch) => {
                        const branchMaskId = `branch-mask-${branch.id.replace(/\s/g, '').toLowerCase()}`;
                        return (
                            <mask id={branchMaskId} key={branchMaskId}>
                                <rect width={CANVAS_WIDTH} height={CANVAS_HEIGHT} fill="black" />
                                {branch.maskStrokes.map((stroke, index) => (
                                    <motion.path
                                        key={`${branch.id}-mask-stroke-${index}`}
                                        d={stroke.d}
                                        stroke="white"
                                        strokeWidth={stroke.width}
                                        strokeLinecap="round"
                                        fill="none"
                                        initial={{ pathLength: 0 }}
                                        animate={{ pathLength: progressByTheme[branch.id].progress }}
                                        transition={{ duration: 1.05 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                                    />
                                ))}
                                {/* 完成时：用加宽的所有 maskStroke 路径填补遮罩缝隙 */}
                                {branch.maskStrokes.map((stroke, index) => (
                                    <motion.path
                                        key={`${branch.id}-completion-wide-${index}`}
                                        d={stroke.d}
                                        stroke="white"
                                        strokeWidth={stroke.width * 2.5}
                                        strokeLinecap="round"
                                        fill="none"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: progressByTheme[branch.id].progress >= 1 ? 1 : 0 }}
                                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                                    />
                                ))}
                                <motion.path
                                    d={branch.guidePath}
                                    stroke="white"
                                    strokeWidth={branch.completionStrokeWidth * 1.5}
                                    strokeLinecap="round"
                                    fill="none"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: progressByTheme[branch.id].progress >= 1 ? 1 : 0 }}
                                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                                />
                                <motion.circle
                                    cx={branch.endpoint.x}
                                    cy={branch.endpoint.y}
                                    r={branch.endpointRadius}
                                    fill="white"
                                    initial={{ scale: 0 }}
                                    animate={{ scale: progressByTheme[branch.id].progress > 0 ? progressByTheme[branch.id].progress : 0 }}
                                    transition={{ duration: 0.8 }}
                                />
                                <motion.circle
                                    cx="682"
                                    cy="384"
                                    r={54}
                                    fill="white"
                                    initial={{ scale: 0.3 }}
                                    animate={{ scale: progressByTheme[branch.id].progress > 0 ? 1 : 0.3 }}
                                    transition={{ duration: 0.6 }}
                                />
                            </mask>
                        );
                    })}

                    {branchConfigs.map((branch) => {
                        const visual = getThemeVisual(branch.id);
                        return (
                            <linearGradient
                                key={`gradient-${branch.id}`}
                                id={`branch-line-gradient-${branch.id.replace(/\s/g, '')}`}
                                x1="682"
                                y1="384"
                                x2={branch.endpoint.x}
                                y2={branch.endpoint.y}
                                gradientUnits="userSpaceOnUse"
                            >
                                <stop offset="0%" stopColor={visual.accent} stopOpacity="0.95" />
                                <stop offset="100%" stopColor={visual.aux} stopOpacity="0.95" />
                            </linearGradient>
                        );
                    })}
                </defs>

                <motion.image
                    href="/TreeImage.png"
                    x="0"
                    y="0"
                    width={CANVAS_WIDTH}
                    height={CANVAS_HEIGHT}
                    preserveAspectRatio="xMidYMid slice"
                    filter="url(#tree-grayscale)"
                    initial={{ opacity: 0.9 }}
                    animate={{ opacity: isAllThemesComplete ? 0 : 0.9 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />

                <motion.image
                    href="/TreeImage.png"
                    x="0"
                    y="0"
                    width={CANVAS_WIDTH}
                    height={CANVAS_HEIGHT}
                    preserveAspectRatio="xMidYMid slice"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isAllThemesComplete ? 1 : 0 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                />

                {branchConfigs.map((branch) => {
                    const visual = getThemeVisual(branch.id);
                    const progressInfo = progressByTheme[branch.id];
                    const gradientId = `branch-line-gradient-${branch.id.replace(/\s/g, '')}`;
                    const maskId = `branch-mask-${branch.id.replace(/\s/g, '').toLowerCase()}`;
                    const isComplete = progressInfo.progress >= 1;
                    const labelX = branch.endpoint.x + (branch.endpoint.x < 680 ? -60 : 18);
                    const labelY = branch.endpoint.y + (branch.endpoint.y < 360 ? -18 : 26);

                    return (
                        <g key={branch.id}>
                            <image
                                href="/TreeImage.png"
                                x="0"
                                y="0"
                                width={CANVAS_WIDTH}
                                height={CANVAS_HEIGHT}
                                preserveAspectRatio="xMidYMid slice"
                                mask={`url(#${maskId})`}
                                opacity="0.98"
                            />

                            <motion.path
                                d={branch.guidePath}
                                stroke={`url(#${gradientId})`}
                                strokeWidth={10}
                                strokeLinecap="round"
                                fill="none"
                                initial={{ pathLength: 0 }}
                                animate={{ pathLength: progressInfo.progress }}
                                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                                style={{ filter: `drop-shadow(0 0 10px ${visual.glowRgba})` }}
                            />

                            <motion.circle
                                cx={branch.endpoint.x}
                                cy={branch.endpoint.y}
                                r={isComplete ? 15 : 10}
                                fill={isComplete ? visual.accent : '#767676'}
                                animate={{
                                    scale: isComplete ? [1, 1.16, 1] : 1,
                                    opacity: progressInfo.progress > 0 ? 1 : 0.5,
                                }}
                                transition={{ duration: 1.2, repeat: isComplete ? Infinity : 0 }}
                            />

                            <text
                                x={labelX}
                                y={labelY}
                                fill={visual.accent}
                                opacity={Math.max(0.42, progressInfo.progress)}
                                fontSize="18"
                                letterSpacing="2"
                                fontFamily="'Noto Serif SC', serif"
                            >
                                {branch.label}
                            </text>
                        </g>
                    );
                })}

                <motion.circle
                    cx="682"
                    cy="384"
                    r="44"
                    fill="#F5D46A"
                    animate={{ scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] }}
                    transition={{ duration: 2.4, repeat: Infinity }}
                    style={{ filter: 'drop-shadow(0 0 26px rgba(245, 212, 106, 0.6))' }}
                />
                <circle cx="682" cy="384" r="82" fill="none" stroke="rgba(245, 212, 106, 0.3)" strokeWidth="1.5" />
            </svg>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6 relative z-20 bg-gradient-to-b from-transparent to-black/30">
                {branchConfigs.map((branch) => {
                    const metadata = themeMetadata[branch.id];
                    const visual = getThemeVisual(branch.id);
                    const progressInfo = progressByTheme[branch.id];
                    const percent = Math.round(progressInfo.progress * 100);

                    return (
                        <Link
                            key={branch.id}
                            href={`/theme/${encodeURIComponent(branch.id)}`}
                            className="group border border-stone-700/50 p-4 transition-colors hover:border-stone-500/70"
                            style={{ background: `linear-gradient(135deg, ${visual.atmosphere}55 0%, rgba(12,12,12,0.85) 70%)` }}
                        >
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm tracking-widest text-stone-300">{metadata.displayName}</span>
                                <span className="text-xs font-medium" style={{ color: visual.accent }}>
                                    {progressInfo.witnessedCount}/{progressInfo.totalCount}
                                </span>
                            </div>
                            <div className="h-2 bg-stone-700/60 overflow-hidden">
                                <motion.div
                                    className="h-full"
                                    style={{ background: `linear-gradient(to right, ${visual.accent}, ${visual.aux})` }}
                                    initial={{ width: 0 }}
                                    animate={{ width: `${percent}%` }}
                                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                                />
                            </div>
                            <div className="mt-2 text-xs text-stone-400">已点亮 {percent}%</div>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
