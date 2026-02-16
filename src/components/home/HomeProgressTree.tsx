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

                    {/* ── 中心古铜镜/金印 专用滤镜与渐变 ── */}
                    <radialGradient id="seal-body-gradient" cx="50%" cy="45%" r="50%">
                        <stop offset="0%" stopColor="#C9A84C" stopOpacity="1" />
                        <stop offset="38%" stopColor="#8B6914" stopOpacity="1" />
                        <stop offset="68%" stopColor="#6B4F0A" stopOpacity="1" />
                        <stop offset="100%" stopColor="#3A2A06" stopOpacity="1" />
                    </radialGradient>

                    <radialGradient id="seal-inner-glow" cx="50%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#FFD700" stopOpacity="0.9" />
                        <stop offset="40%" stopColor="#D4AF37" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#8B6914" stopOpacity="0" />
                    </radialGradient>

                    <radialGradient id="seal-rim-highlight" cx="35%" cy="30%" r="65%">
                        <stop offset="0%" stopColor="#F5E6A3" stopOpacity="0.6" />
                        <stop offset="50%" stopColor="#C9A84C" stopOpacity="0.15" />
                        <stop offset="100%" stopColor="#3A2A06" stopOpacity="0" />
                    </radialGradient>

                    <filter id="seal-patina" x="-20%" y="-20%" width="140%" height="140%">
                        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="4" seed="8" result="noise" />
                        <feColorMatrix type="saturate" values="0" in="noise" result="grayNoise" />
                        <feBlend mode="overlay" in="SourceGraphic" in2="grayNoise" result="patina" />
                        <feComposite in="patina" in2="SourceGraphic" operator="in" />
                    </filter>

                    <filter id="seal-text-glow" x="-50%" y="-50%" width="200%" height="200%">
                        <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur1" />
                        <feColorMatrix type="matrix" values="1 0.8 0 0 0  0.7 0.5 0 0 0  0 0 0 0 0  0 0 0 1.2 0" in="blur1" result="gold" />
                        <feGaussianBlur in="SourceGraphic" stdDeviation="1" result="blur2" />
                        <feMerge>
                            <feMergeNode in="gold" />
                            <feMergeNode in="blur2" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>

                    <filter id="seal-outer-glow" x="-80%" y="-80%" width="260%" height="260%">
                        <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="glow" />
                        <feColorMatrix type="matrix" values="1 0.85 0 0 0.1  0.75 0.55 0 0 0  0.1 0.05 0 0 0  0 0 0 0.7 0" in="glow" />
                    </filter>

                    <filter id="seal-noise-texture" x="0%" y="0%" width="100%" height="100%">
                        <feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="3" seed="42" result="fine" />
                        <feColorMatrix type="saturate" values="0" in="fine" result="grayFine" />
                        <feBlend mode="soft-light" in="SourceGraphic" in2="grayFine" />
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

                {/* ════════ 中心古铜镜 / 金印 ════════ */}
                <g transform="translate(682, 384)">
                    {/* 最外层：若隐若现的光晕 */}
                    <motion.circle
                        r="88"
                        fill="none"
                        stroke="url(#seal-inner-glow)"
                        strokeWidth="1.2"
                        opacity={0.35}
                        animate={{ scale: [1, 1.06, 1], opacity: [0.3, 0.45, 0.3] }}
                        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                    />

                    {/* 云雷纹环（回形纹） — 四段旋转的纹路 */}
                    <motion.g
                        animate={{ rotate: [0, 360] }}
                        transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
                        opacity={0.28}
                    >
                        {[0, 90, 180, 270].map((angle) => (
                            <g key={`cloud-${angle}`} transform={`rotate(${angle})`}>
                                <path
                                    d="M0,-72 L8,-72 L8,-64 L-4,-64 L-4,-56 L12,-56 L12,-72 L16,-72 L16,-52 L-8,-52 L-8,-68 L0,-68 Z"
                                    fill="#C9A84C"
                                    opacity="0.6"
                                />
                                <path
                                    d="M24,-72 L28,-72 L28,-58 L20,-58 L20,-66 L24,-66 Z"
                                    fill="#8B6914"
                                    opacity="0.5"
                                />
                                <path
                                    d="M34,-70 L42,-70 L42,-62 L38,-62 L38,-66 L34,-66 Z"
                                    fill="#C9A84C"
                                    opacity="0.45"
                                />
                            </g>
                        ))}
                    </motion.g>

                    {/* 第二环：回形纹静态装饰 */}
                    <motion.g
                        animate={{ rotate: [0, -360] }}
                        transition={{ duration: 180, repeat: Infinity, ease: 'linear' }}
                        opacity={0.18}
                    >
                        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                            <rect
                                key={`hui-${angle}`}
                                transform={`rotate(${angle})`}
                                x="-2"
                                y="-80"
                                width="4"
                                height="8"
                                rx="1"
                                fill="#D4AF37"
                            />
                        ))}
                    </motion.g>

                    {/* 外圈凸缘 — 青铜镜边缘 */}
                    <circle r="62" fill="none" stroke="#6B4F0A" strokeWidth="4" opacity="0.7" />
                    <circle r="60" fill="none" stroke="#C9A84C" strokeWidth="1" opacity="0.4" />
                    <circle r="65" fill="none" stroke="#3A2A06" strokeWidth="2" opacity="0.5" />

                    {/* 镜体底盘 — 带斑驳肌理的磨砂金 */}
                    <circle r="56" fill="url(#seal-body-gradient)" filter="url(#seal-patina)" />

                    {/* 镜面内高光 — 模拟立体弧面 */}
                    <circle r="56" fill="url(#seal-rim-highlight)" opacity="0.5" />

                    {/* 细密噪点质感层 */}
                    <circle r="56" fill="url(#seal-body-gradient)" filter="url(#seal-noise-texture)" opacity="0.3" />

                    {/* 内圈凹槽 */}
                    <circle r="42" fill="none" stroke="#3A2A06" strokeWidth="2.5" opacity="0.6" />
                    <circle r="40" fill="none" stroke="#8B6914" strokeWidth="0.8" opacity="0.4" />

                    {/* 内底：深色凹陷区域 */}
                    <circle r="38" fill="#2A1F06" opacity="0.5" />

                    {/* ── "穗"字 ── 篆书风格，笔画缝隙透光 */}
                    <g filter="url(#seal-text-glow)">
                        <text
                            textAnchor="middle"
                            dominantBaseline="central"
                            fontSize="46"
                            fontFamily="'Noto Serif SC', 'KaiTi', 'STKaiti', 'SimSun', serif"
                            fontWeight="900"
                            fill="#FFD700"
                            opacity="0.95"
                            style={{ letterSpacing: '0' }}
                        >
                            穗
                        </text>
                    </g>

                    {/* 字面上方的磨砂遮罩——让金字不那么"数字感" */}
                    <circle
                        r="38"
                        fill="url(#seal-body-gradient)"
                        opacity="0.12"
                        style={{ mixBlendMode: 'overlay' }}
                    />

                    {/* 笔画透光效果 — 从中心散射 */}
                    <motion.circle
                        r="34"
                        fill="url(#seal-inner-glow)"
                        opacity={0.35}
                        animate={{ opacity: [0.25, 0.45, 0.25], scale: [0.97, 1.03, 0.97] }}
                        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                        style={{ mixBlendMode: 'screen' }}
                    />

                    {/* 最外层大光晕 */}
                    <motion.circle
                        r="72"
                        fill="none"
                        filter="url(#seal-outer-glow)"
                        stroke="#FFD700"
                        strokeWidth="2"
                        animate={{ opacity: [0.15, 0.3, 0.15] }}
                        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                    />
                </g>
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
