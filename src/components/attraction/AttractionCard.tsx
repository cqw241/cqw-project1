'use client';

import React from 'react';
import { Attraction, RelationType } from '@/types';
import { getConnectedAttraction, themeMetadata } from '@/data/attractions';
import { getThemeVisual } from '@/config/themeVisuals';
import { ThemeBadge } from '@/components/common';
import Link from 'next/link';
import { motion } from 'framer-motion';

// Hero Background images mapped per attraction (placeholder paths)
const heroImages: Record<string, string> = {
    // 将来用真实图片替换这些路径
};

interface AttractionHeaderProps {
    attraction: Attraction;
}

// 历史地位维度标签
const statusDimensionLabels: Record<string, { label: string; icon: string }> = {
    guangzhou: { label: '广州史', icon: '粤' },
    china: { label: '中国史', icon: '华' },
    world: { label: '世界史', icon: '球' },
};

export const AttractionHeader: React.FC<AttractionHeaderProps> = ({
    attraction,
}) => {
    const metadata = themeMetadata[attraction.theme];
    const visual = getThemeVisual(attraction.theme);
    const heroImage = heroImages[attraction.id];
    const statusEntries = attraction.historical_status
        ? Object.entries(attraction.historical_status).filter(([, v]) => v)
        : [];

    return (
        <motion.header
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative min-h-[85vh] flex items-end overflow-hidden"
            style={{ background: visual.atmosphere }}
        >
            {/* Layer 1: 背景图片 / 占位 */}
            {heroImage ? (
                <div
                    className="absolute inset-0 bg-cover bg-center transition-opacity duration-700"
                    style={{
                        backgroundImage: `url(${heroImage})`,
                        filter: 'saturate(0.3) brightness(0.6)',
                    }}
                />
            ) : (
                <div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{ background: visual.heroFallback }}
                >
                    <div className="opacity-20 border border-dashed px-6 py-4 text-center" style={{ borderColor: `${visual.accent}40` }}>
                        <span className="text-sm tracking-wider" style={{ color: `${visual.accent}60` }}>
                            [待插入: {visual.heroImagePlaceholder}]
                        </span>
                    </div>
                </div>
            )}

            {/* Layer 2: 蒙版层 (保证文字可读性) */}
            <div className="absolute inset-0" style={{ background: visual.heroOverlay }} />

            {/* Layer 3: 大气雾效 */}
            <div className="atmosphere-fog">
                <div className="fog-layer" style={{ background: visual.fogGradient }} />
            </div>

            {/* Layer 4: 装饰元素 */}
            <div className="absolute inset-0 pointer-events-none">
                <div
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[450px]"
                    style={{ background: `radial-gradient(ellipse at center, ${visual.accent}15 0%, transparent 60%)` }}
                />
                <div className="absolute left-8 md:left-12 top-20 w-px h-40" style={{ background: `linear-gradient(180deg, ${visual.accent}30, transparent)` }} />
                <div className="absolute right-8 md:right-12 top-20 w-px h-40" style={{ background: `linear-gradient(180deg, ${visual.accent}30, transparent)` }} />
            </div>

            {/* Layer 5: 内容 */}
            <div className="max-w-5xl mx-auto relative z-10 px-6 pb-20 pt-32 w-full">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="mb-8"
                >
                    <ThemeBadge theme={attraction.theme} />
                </motion.div>

                <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="w-24 h-px mb-8 origin-left"
                    style={{ background: `linear-gradient(90deg, ${visual.accent}, transparent)` }}
                />

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="hero-title mb-6"
                    style={{
                        background: `linear-gradient(180deg, ${visual.accent} 0%, ${visual.aux} 50%, ${visual.accent} 100%)`,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                    }}
                >
                    {attraction.name}
                </motion.h1>

                {/* NEW: core_value — 一句话回答"为什么不可替代" */}
                {attraction.core_value && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.7 }}
                        className="mb-10"
                    >
                        <p className="core-value-text" style={{ color: visual.accent }}>
                            「{attraction.core_value}」
                        </p>
                    </motion.div>
                )}

                {/* NEW: historical_status — 广州/中国/世界 三维地位徽章 */}
                {statusEntries.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.75, duration: 0.7 }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12 max-w-4xl"
                    >
                        {statusEntries.map(([key, value], idx) => {
                            const dim = statusDimensionLabels[key] || { label: key, icon: '●' };
                            return (
                                <motion.div
                                    key={key}
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.85 + idx * 0.12, duration: 0.5 }}
                                    className="status-badge-card group"
                                    style={{
                                        background: `linear-gradient(135deg, ${visual.atmosphere}f0 0%, rgba(0,0,0,0.6) 100%)`,
                                        border: `1px solid ${visual.accent}30`,
                                        ['--badge-accent' as string]: visual.accent,
                                    }}
                                >
                                    <div className="flex items-start gap-3">
                                        <div
                                            className="status-badge-icon flex-shrink-0"
                                            style={{
                                                borderColor: `${visual.accent}60`,
                                                color: visual.accent,
                                            }}
                                        >
                                            {dim.icon}
                                        </div>
                                        <div className="min-w-0">
                                            <span className="block text-xs font-bold tracking-widest mb-1.5 uppercase" style={{ color: `${visual.accent}90` }}>
                                                {dim.label}
                                            </span>
                                            <p className="text-sm leading-relaxed" style={{ color: 'rgba(245,240,230,0.75)' }}>
                                                {value}
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                )}

                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1, duration: 0.8 }}
                    className="relative max-w-3xl"
                >
                    <div className="absolute -left-6 top-0 bottom-0 w-1"
                        style={{
                            background: `linear-gradient(180deg, ${visual.accent} 0%, transparent 100%)`,
                            boxShadow: `0 0 15px ${visual.glowRgba}`
                        }}
                    />
                    <p className="soul-text pl-6">
                        {attraction.historical_significance}
                    </p>
                </motion.div>

                <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 1.2, duration: 1 }}
                    className="ornate-divider mt-16 origin-center"
                />
            </div>
        </motion.header>
    );
};

interface EvidenceSectionProps {
    details: string[];
    theme: string;
}

export const EvidenceSection: React.FC<EvidenceSectionProps> = ({
    details,
    theme,
}) => {
    const visual = getThemeVisual(theme as any);
    const chineseNumbers = ['壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌'];

    return (
        <section
            className="py-20 px-6 relative overflow-hidden"
            style={{
                background: `linear-gradient(180deg, ${visual.atmosphere} 0%, ${visual.atmosphere}cc 50%, ${visual.atmosphere} 100%)`,
            }}
        >
            {/* 微弱大气效果 */}
            <div className="absolute inset-0 pointer-events-none">
                <div
                    className="absolute bottom-0 left-0 right-0 h-64 opacity-10"
                    style={{ background: visual.fogGradient }}
                />
            </div>

            <div className="max-w-5xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <h2 className="section-title" style={{ color: visual.accent }}>历史证据</h2>
                    <p className="text-sm mt-6 tracking-wider" style={{ color: `${visual.accent}60` }}>
                        支撑定性的关键史实
                    </p>
                </motion.div>

                <div className="space-y-6">
                    {details.map((detail, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                delay: index * 0.15,
                                duration: 0.6,
                                ease: [0.22, 1, 0.36, 1]
                            }}
                            className="evidence-card group hover:border-opacity-60 transition-all duration-500"
                            style={{
                                borderLeftColor: visual.accent,
                                ['--theme-accent' as string]: visual.accent,
                            }}
                        >
                            <div className="flex gap-6 relative z-10">
                                <span
                                    className="text-3xl font-serif font-bold flex-shrink-0 group-hover:opacity-100 transition-opacity"
                                    style={{ color: visual.accent, opacity: 0.4 }}
                                >
                                    {chineseNumbers[index] || index + 1}
                                </span>
                                <p className="leading-relaxed text-lg" style={{ color: 'rgba(245,240,230,0.7)' }}>
                                    {detail}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const RelationBadge: React.FC<{ type: RelationType; color: string }> = ({ type, color }) => {
    const relationLabels: Record<RelationType, string> = {
        Evolution: '演变',
        Context: '背景',
        Contrast: '对比',
        Dialogue: '对话',
        Causality: '因果',
        Parallel: '并行',
        Outcome: '成果',
        Proximity: '邻近',
        Similarity: '相似',
        Redemption: '救赎',
        Transformation: '转折',
        Echo: '呼应',
        DeepDive: '深度',
        Expansion: '延伸',
        Cycle: '闭环',
        Conflict: '冲突',
        Tribute: '致敬',
    };

    return (
        <span
            className="inline-flex items-center px-4 py-2 text-sm font-bold tracking-widest border"
            style={{
                borderColor: color,
                color: color,
                backgroundColor: `${color}15`,
                boxShadow: `0 0 15px ${color}20`
            }}
        >
            {relationLabels[type]}
        </span>
    );
};

interface ConnectionProps {
    connection: {
        target_id: string;
        target_name: string;
        relation_type: RelationType;
        description: string;
    };
    fromAttraction: Attraction;
    index: number;
}

const ConnectionCard: React.FC<ConnectionProps> = ({
    connection,
    fromAttraction,
    index,
}) => {
    const targetAttr = getConnectedAttraction(connection.target_id);
    const visual = getThemeVisual(fromAttraction.theme);

    return (
        <Link href={`/attraction/${connection.target_id}`}>
            <motion.article
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                    delay: index * 0.15,
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1]
                }}
                whileHover={{ y: -4 }}
                className="cursor-pointer group relative"
            >
                {/* "虫洞" 外框 */}
                <div
                    className="relative p-8 overflow-hidden"
                    style={{
                        background: `linear-gradient(135deg, ${visual.atmosphere}e0 0%, ${visual.atmosphere}99 100%)`,
                        border: `1px solid ${visual.accent}25`,
                        transition: 'all 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                >
                    {/* 发光边缘 Hover */}
                    <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                        style={{
                            boxShadow: `inset 0 0 40px ${visual.glowRgba}, 0 0 30px ${visual.glowRgba}`,
                        }}
                    />

                    {/* 顶部发光线 */}
                    <div
                        className="absolute top-0 left-1/4 right-1/4 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                        style={{ background: `linear-gradient(90deg, transparent, ${visual.accent}, transparent)` }}
                    />

                    {/* 关系逻辑词 (大字) */}
                    <div className="mb-6">
                        <div className="flex items-center gap-4 mb-4">
                            <span className="text-sm font-serif" style={{ color: `${visual.accent}70` }}>
                                {fromAttraction.name}
                            </span>
                            <svg className="w-6 h-6 flex-shrink-0" style={{ color: `${visual.accent}50` }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" strokeDasharray="6 3" />
                            </svg>
                            <span className="text-sm font-serif" style={{ color: `${visual.accent}70` }}>
                                {connection.target_name}
                            </span>
                        </div>

                        <RelationBadge type={connection.relation_type} color={visual.accent} />
                    </div>

                    {/* 连接描述 (核心叙事过渡) */}
                    <p
                        className="text-lg font-serif leading-relaxed mb-6"
                        style={{ color: 'rgba(245,240,230,0.65)' }}
                    >
                        {connection.description}
                    </p>

                    {/* 底部：目标信息 */}
                    <div className="flex items-center justify-between pt-4" style={{ borderTop: `1px solid ${visual.accent}15` }}>
                        <div className="flex items-center gap-3">
                            <h3
                                className="text-xl font-serif font-bold transition-colors duration-300"
                                style={{ color: visual.accent }}
                            >
                                {connection.target_name}
                            </h3>
                            {targetAttr && <ThemeBadge theme={targetAttr.theme} />}
                        </div>

                        <span
                            className="flex items-center gap-2 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            style={{ color: visual.accent }}
                        >
                            <span className="tracking-wider">穿越</span>
                            <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                        </span>
                    </div>
                </div>
            </motion.article>
        </Link>
    );
};

interface ConnectionsNetworkProps {
    attraction: Attraction;
}

// NEW: 最强关联的"下一站"专属大卡片
const PrimaryConnectionCard: React.FC<{
    connection: {
        target_id: string;
        target_name: string;
        relation_type: RelationType;
        description: string;
        is_primary_next?: boolean;
    };
    fromAttraction: Attraction;
}> = ({ connection, fromAttraction }) => {
    const targetAttr = getConnectedAttraction(connection.target_id);
    const visual = getThemeVisual(fromAttraction.theme);

    return (
        <Link href={`/attraction/${connection.target_id}`}>
            <motion.article
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6 }}
                className="cursor-pointer group relative"
            >
                <div
                    className="relative p-10 overflow-hidden"
                    style={{
                        background: `linear-gradient(135deg, ${visual.atmosphere}f0 0%, ${visual.atmosphere}99 100%)`,
                        border: `2px solid ${visual.accent}40`,
                        boxShadow: `0 0 40px ${visual.glowRgba}, inset 0 1px 0 ${visual.accent}20`,
                        transition: 'all 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                >
                    {/* 发光边缘 Hover */}
                    <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                        style={{
                            boxShadow: `inset 0 0 60px ${visual.glowRgba}, 0 0 50px ${visual.glowRgba}`,
                        }}
                    />

                    {/* 顶部发光线 */}
                    <div
                        className="absolute top-0 left-0 right-0 h-[2px]"
                        style={{ background: `linear-gradient(90deg, transparent, ${visual.accent}, transparent)` }}
                    />

                    {/* 关系逻辑词 */}
                    <div className="mb-6">
                        <div className="flex items-center gap-4 mb-5">
                            <span className="text-base font-serif font-bold" style={{ color: visual.accent }}>
                                {fromAttraction.name}
                            </span>
                            <svg className="w-8 h-8 flex-shrink-0" style={{ color: visual.accent }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                            </svg>
                            <span className="text-base font-serif font-bold" style={{ color: visual.accent }}>
                                {connection.target_name}
                            </span>
                        </div>
                        <RelationBadge type={connection.relation_type} color={visual.accent} />
                    </div>

                    {/* 连接描述 */}
                    <p
                        className="text-xl font-serif leading-relaxed mb-8"
                        style={{ color: 'rgba(245,240,230,0.75)' }}
                    >
                        {connection.description}
                    </p>

                    {/* 底部：目标信息 + 交通信息 */}
                    <div
                        className="flex items-center justify-between pt-6 flex-wrap gap-4"
                        style={{ borderTop: `1px solid ${visual.accent}25` }}
                    >
                        <div className="flex items-center gap-3">
                            <h3
                                className="text-2xl font-serif font-bold"
                                style={{ color: visual.accent }}
                            >
                                {connection.target_name}
                            </h3>
                            {targetAttr && <ThemeBadge theme={targetAttr.theme} />}
                        </div>

                        <div className="flex items-center gap-5">
                            {/* 交通提示 */}
                            {targetAttr && (
                                <span
                                    className="flex items-center gap-2 text-sm"
                                    style={{ color: `${visual.accent}80` }}
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    {targetAttr.location.transport}
                                </span>
                            )}

                            <span
                                className="flex items-center gap-2 text-sm font-medium opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                                style={{ color: visual.accent }}
                            >
                                <span className="tracking-wider">立即前往</span>
                                <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </span>
                        </div>
                    </div>
                </div>
            </motion.article>
        </Link>
    );
};

export const ConnectionsNetwork: React.FC<ConnectionsNetworkProps> = ({
    attraction,
}) => {
    if (attraction.connections.length === 0) {
        return null;
    }

    const visual = getThemeVisual(attraction.theme);
    const primaryConnection = attraction.connections.find(c => c.is_primary_next);
    const otherConnections = attraction.connections.filter(c => !c.is_primary_next);

    return (
        <section
            className="py-20 px-6 relative overflow-hidden"
            style={{
                background: `linear-gradient(180deg, ${visual.atmosphere}cc 0%, ${visual.atmosphere} 100%)`,
            }}
        >
            <div className="max-w-5xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <h2 className="section-title" style={{ color: visual.accent }}>历史下一站</h2>
                    <p className="text-sm mt-6 tracking-wider" style={{ color: `${visual.accent}50` }}>
                        沿着历史脉络，跨越时空的下一个节点
                    </p>
                </motion.div>

                {/* 虚线连接视觉 */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-6 mb-10"
                >
                    <div className="flex items-center gap-3">
                        <span
                            className="w-4 h-4"
                            style={{
                                backgroundColor: visual.accent,
                                boxShadow: `0 0 10px ${visual.accent}`
                            }}
                        />
                        <span className="text-sm" style={{ color: `${visual.accent}70` }}>
                            {attraction.name}
                        </span>
                    </div>
                    <div className="flex-1 max-w-32">
                        <svg width="100%" height="10" viewBox="0 0 100 10" preserveAspectRatio="none">
                            <line
                                x1="0" y1="5" x2="100" y2="5"
                                stroke={visual.accent}
                                strokeWidth="1.5"
                                strokeDasharray="6 4"
                                opacity="0.4"
                            />
                            <circle r="2" fill={visual.accent} opacity="0.8">
                                <animateMotion dur="1.5s" repeatCount="indefinite" path="M0,5 L100,5" />
                            </circle>
                        </svg>
                    </div>
                    <span className="text-sm tracking-wider" style={{ color: `${visual.accent}40` }}>
                        虫洞入口
                    </span>
                </motion.div>

                {/* NEW: Primary "最强关联" 推荐卡片 - 突出显示 */}
                {primaryConnection && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-8"
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <span
                                className="inline-flex items-center px-3 py-1 text-xs font-bold tracking-widest"
                                style={{
                                    background: `${visual.accent}20`,
                                    border: `1px solid ${visual.accent}60`,
                                    color: visual.accent,
                                    boxShadow: `0 0 20px ${visual.glowRgba}`,
                                }}
                            >
                                ★ 最推荐的下一站
                            </span>
                        </div>
                        <PrimaryConnectionCard
                            connection={primaryConnection}
                            fromAttraction={attraction}
                        />
                    </motion.div>
                )}

                {/* 其他关联 */}
                {otherConnections.length > 0 && (
                    <div className="space-y-6">
                        {otherConnections.map((connection, index) => (
                            <ConnectionCard
                                key={connection.target_id}
                                connection={connection}
                                fromAttraction={attraction}
                                index={index}
                            />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};
