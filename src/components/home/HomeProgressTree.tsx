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

const themeCardFlavors: Record<Theme, { emblem: string; tagline: string }> = {
    'Red Tourism': { emblem: '炬', tagline: '革命记忆脉冲' },
    'Innovation': { emblem: '芯', tagline: '未来引擎跃迁' },
    'Maritime Silk Road': { emblem: '航', tagline: '海丝潮汐回响' },
    'Lingnan Culture': { emblem: '韵', tagline: '岭南风物织影' },
};

function hexToRgba(hex: string, alpha: number): string {
    const normalized = hex.replace('#', '');
    if (normalized.length !== 6) {
        return `rgba(255,255,255,${alpha})`;
    }
    const red = Number.parseInt(normalized.slice(0, 2), 16);
    const green = Number.parseInt(normalized.slice(2, 4), 16);
    const blue = Number.parseInt(normalized.slice(4, 6), 16);
    return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

function getThemeTexture(theme: Theme, accent: string, aux: string): string {
    if (theme === 'Red Tourism') {
        return `repeating-linear-gradient(45deg, ${hexToRgba(accent, 0.1)} 0 2px, transparent 2px 14px)`;
    }
    if (theme === 'Innovation') {
        return `linear-gradient(90deg, ${hexToRgba(aux, 0.14)} 1px, transparent 1px), linear-gradient(0deg, ${hexToRgba(accent, 0.14)} 1px, transparent 1px)`;
    }
    if (theme === 'Maritime Silk Road') {
        return `radial-gradient(circle at 14% 24%, ${hexToRgba(aux, 0.25)} 0 3px, transparent 4px), repeating-linear-gradient(170deg, ${hexToRgba(accent, 0.09)} 0 8px, transparent 8px 22px)`;
    }
    return `radial-gradient(circle at 86% 18%, ${hexToRgba(accent, 0.2)} 0 3px, transparent 4px), repeating-linear-gradient(120deg, ${hexToRgba(aux, 0.11)} 0 2px, transparent 2px 14px)`;
}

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
                                        strokeLinecap="butt"
                                        fill="none"
                                        initial={{ pathLength: 0, opacity: 0 }}
                                        animate={{
                                            pathLength: progressByTheme[branch.id].progress,
                                            opacity: progressByTheme[branch.id].progress > 0 ? 1 : 0,
                                        }}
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
                                    initial={{ scale: 0, opacity: 0 }}
                                    animate={{
                                        scale: progressByTheme[branch.id].progress > 0 ? progressByTheme[branch.id].progress : 0,
                                        opacity: progressByTheme[branch.id].progress > 0 ? 1 : 0,
                                    }}
                                    transition={{ duration: 0.8 }}
                                />
                                <motion.circle
                                    cx="682"
                                    cy="384"
                                    r={54}
                                    fill="white"
                                    initial={{ scale: 0, opacity: 0 }}
                                    animate={{
                                        scale: progressByTheme[branch.id].progress > 0 ? 1 : 0,
                                        opacity: progressByTheme[branch.id].progress > 0 ? 1 : 0,
                                    }}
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
                                strokeLinecap="butt"
                                fill="none"
                                initial={{ pathLength: 0, opacity: 0 }}
                                animate={{
                                    pathLength: progressInfo.progress,
                                    opacity: progressInfo.progress > 0 ? 1 : 0,
                                }}
                                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                                style={{ filter: `drop-shadow(0 0 10px ${visual.glowRgba})` }}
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
                    const flavor = themeCardFlavors[branch.id];
                    const textureLayer = getThemeTexture(branch.id, visual.accent, visual.aux);
                    const cardBackground = `linear-gradient(132deg, ${hexToRgba(visual.atmosphere, 0.92)} 0%, rgba(10,10,10,0.9) 72%), ${textureLayer}`;

                    return (
                        <Link
                            key={branch.id}
                            href={`/theme/${encodeURIComponent(branch.id)}`}
                            className="group relative overflow-hidden border p-4 transition-all duration-300"
                            style={{
                                borderColor: hexToRgba(visual.accent, 0.42),
                                background: cardBackground,
                                backgroundSize: branch.id === 'Innovation' ? '16px 16px, 16px 16px' : 'auto',
                                boxShadow: `inset 0 0 0 1px ${hexToRgba(visual.aux, 0.15)}, 0 0 18px ${hexToRgba(visual.accent, 0.18)}`,
                            }}
                        >
                            <span
                                className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                                style={{
                                    background: `linear-gradient(110deg, transparent 0%, ${hexToRgba(visual.accent, 0.1)} 38%, transparent 74%)`,
                                }}
                            />

                            <span
                                className="absolute left-0 top-0 h-0.5 w-full"
                                style={{ background: `linear-gradient(90deg, ${visual.accent} 0%, ${visual.aux} 100%)` }}
                            />

                            <div className="relative z-10 flex items-center justify-between mb-2">
                                <div className="flex items-center gap-3">
                                    <span
                                        className="inline-flex items-center justify-center w-8 h-8 text-sm font-serif"
                                        style={{
                                            color: visual.accent,
                                            border: `1px solid ${hexToRgba(visual.aux, 0.38)}`,
                                            background: `radial-gradient(circle at 30% 30%, ${hexToRgba(visual.accent, 0.2)} 0%, ${hexToRgba(visual.atmosphere, 0.65)} 74%)`,
                                        }}
                                    >
                                        {flavor.emblem}
                                    </span>
                                    <span className="text-sm tracking-[0.18em]" style={{ color: hexToRgba(visual.aux, 0.95) }}>
                                        {metadata.displayName}
                                    </span>
                                </div>
                                <span className="text-xs font-medium" style={{ color: visual.accent }}>
                                    {progressInfo.witnessedCount}/{progressInfo.totalCount}
                                </span>
                            </div>

                            <div className="relative z-10 h-2 overflow-hidden" style={{ background: hexToRgba(visual.aux, 0.2) }}>
                                <motion.div
                                    className="h-full"
                                    style={{ background: `linear-gradient(to right, ${visual.accent}, ${visual.aux})` }}
                                    initial={{ width: 0 }}
                                    animate={{ width: `${percent}%` }}
                                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                                />
                            </div>

                            <div className="relative z-10 mt-2 flex items-center justify-between text-xs">
                                <span style={{ color: hexToRgba(visual.aux, 0.8) }}>{flavor.tagline}</span>
                                <span style={{ color: hexToRgba(visual.aux, 0.72) }}>已点亮 {percent}%</span>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </div>
    );
}
