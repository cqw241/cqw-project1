'use client';

import React, { useRef, useEffect, useState, useMemo } from 'react';
import { Attraction, Theme } from '@/types';
import { themeMetadata } from '@/data/attractions';
import { getThemeVisual } from '@/config/themeVisuals';
import { useHistory } from '@/context/HistoryContext';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';

interface HorizontalTimeFlowProps {
    attractions: Attraction[];
    theme: Theme;
}

const chineseNumbers = ['壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖', '拾', '拾壹', '拾贰'];

export const HorizontalTimeFlow: React.FC<HorizontalTimeFlowProps> = ({ attractions, theme }) => {
    const metadata = themeMetadata[theme];
    const visual = getThemeVisual(theme);
    const { isWitnessed, totalWitnessed } = useHistory();
    const scrollRef = useRef<HTMLDivElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const [scrollProgress, setScrollProgress] = useState(0);

    // Sort by timeline_order (historical chronology) instead of connections count
    const sortedAttractions = useMemo(() => {
        return [...attractions].sort((a, b) => (a.timeline_order ?? 999) - (b.timeline_order ?? 999));
    }, [attractions]);

    const witnessedInTheme = useMemo(() => {
        return sortedAttractions.filter(a => isWitnessed(a.id)).length;
    }, [sortedAttractions, isWitnessed]);

    // Track horizontal scroll progress
    useEffect(() => {
        const el = scrollRef.current;
        if (!el) return;
        const onScroll = () => {
            const maxScroll = el.scrollWidth - el.clientWidth;
            setScrollProgress(maxScroll > 0 ? el.scrollLeft / maxScroll : 0);
        };
        el.addEventListener('scroll', onScroll, { passive: true });
        return () => el.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <div
            ref={containerRef}
            className="min-h-screen relative overflow-hidden"
            style={{ background: visual.atmosphere }}
        >
            {/* === 大气雾效果层 === */}
            <div className="atmosphere-fog">
                <div
                    className="fog-layer"
                    style={{ background: visual.fogGradient }}
                />
                <div
                    className="fog-layer"
                    style={{
                        background: visual.fogGradient,
                        animationDelay: '-10s',
                        animationDuration: '30s',
                        opacity: 0.08,
                    }}
                />
            </div>

            {/* === 背景水印大字 === */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
                {sortedAttractions.map((_, i) => (
                    <div
                        key={i}
                        className="absolute font-display select-none"
                        style={{
                            fontSize: 'clamp(12rem, 25vw, 20rem)',
                            color: visual.accent,
                            opacity: 0.03,
                            left: `${i * 28 + 5}%`,
                            top: `${20 + (i % 3) * 15}%`,
                            transform: 'rotate(-8deg)',
                            fontFamily: 'var(--display)',
                            lineHeight: 1,
                        }}
                    >
                        {chineseNumbers[i]}
                    </div>
                ))}
            </div>

            {/* === 头部 === */}
            <div className="relative z-10 px-6 md:px-12 pt-20 pb-8">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-sm font-medium mb-10 group transition-colors"
                        style={{ color: `${visual.accent}99` }}
                    >
                        <svg className="w-5 h-5 group-hover:-translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 17L3 12m0 0l4-5m-4 5h18" />
                        </svg>
                        <span className="tracking-wider">返回首页</span>
                    </Link>
                </motion.div>

                <div className="flex items-start gap-8 mb-8">
                    <motion.div
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                        className="w-1.5 h-28 flex-shrink-0 origin-top"
                        style={{
                            background: `linear-gradient(180deg, ${visual.accent} 0%, transparent 100%)`,
                            boxShadow: `0 0 20px ${visual.glowRgba}`
                        }}
                    />
                    <div>
                        <motion.h1
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3, duration: 0.8 }}
                            className="hero-title mb-4"
                            style={{
                                background: `linear-gradient(180deg, ${visual.accent} 0%, ${visual.aux} 100%)`,
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                            }}
                        >
                            {metadata.displayName}
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                            className="text-lg max-w-2xl leading-relaxed"
                            style={{ color: `${visual.accent}99` }}
                        >
                            {metadata.description}
                        </motion.p>
                    </div>
                </div>

                {/* 统计 & 进度 */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                    className="flex items-center gap-10 mt-8 pt-6"
                    style={{ borderTop: `1px solid ${visual.accent}30` }}
                >
                    <div className="text-center">
                        <span className="text-3xl font-serif font-bold block" style={{ color: visual.accent }}>
                            {sortedAttractions.length}
                        </span>
                        <span className="text-xs tracking-widest mt-1 block" style={{ color: `${visual.accent}60` }}>
                            历史节点
                        </span>
                    </div>
                    <div className="text-center">
                        <span className="text-3xl font-serif font-bold block" style={{ color: visual.accent }}>
                            {witnessedInTheme}
                        </span>
                        <span className="text-xs tracking-widest mt-1 block" style={{ color: `${visual.accent}60` }}>
                            已点亮
                        </span>
                    </div>
                    <div className="flex-1 max-w-xs">
                        <div className="h-1 rounded-full overflow-hidden" style={{ background: `${visual.accent}15` }}>
                            <motion.div
                                className="h-full rounded-full"
                                style={{ background: `linear-gradient(90deg, ${visual.accent}, ${visual.aux})` }}
                                initial={{ width: 0 }}
                                animate={{ width: `${sortedAttractions.length > 0 ? (witnessedInTheme / sortedAttractions.length) * 100 : 0}%` }}
                                transition={{ delay: 0.8, duration: 1 }}
                            />
                        </div>
                        <span className="text-xs mt-2 block" style={{ color: `${visual.accent}40` }}>
                            历史图谱进度
                        </span>
                    </div>
                </motion.div>

                {/* 横向滚动提示 */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2, duration: 0.8 }}
                    className="flex items-center gap-3 mt-10"
                    style={{ color: `${visual.accent}50` }}
                >
                    <svg className="w-5 h-5 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                    <span className="text-sm tracking-wider">横向滚动，沿脉络探索</span>
                </motion.div>
            </div>

            {/* === 横向滚动时间轴区域 === */}
            <div className="relative z-10 mt-4">
                {/* 主脉络线 (背景) */}
                <div
                    className="absolute left-0 right-0 h-0.5 z-0"
                    style={{
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: `linear-gradient(90deg, transparent, ${visual.accent}20 10%, ${visual.accent}20 90%, transparent)`,
                    }}
                />

                {/* 发光进度线 */}
                <motion.div
                    className="absolute left-0 h-0.5 z-0"
                    style={{
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: `linear-gradient(90deg, ${visual.accent}, ${visual.aux})`,
                        boxShadow: `0 0 12px ${visual.glowRgba}, 0 0 24px ${visual.glowRgba}`,
                        width: `${scrollProgress * 100}%`,
                    }}
                />

                {/* 横向滚动容器 */}
                <div
                    ref={scrollRef}
                    className="timeline-scroll px-6 md:px-12"
                    style={{ minHeight: '460px', alignItems: 'center' }}
                >
                    {sortedAttractions.map((attraction, index) => {
                        const visited = isWitnessed(attraction.id);
                        const isEven = index % 2 === 0;
                        // Find the relation type connecting this node to the next
                        const nextAttraction = sortedAttractions[index + 1];
                        const connectionToNext = nextAttraction
                            ? attraction.connections.find(c => c.target_id === nextAttraction.id)
                            : undefined;

                        const relationLabels: Record<string, string> = {
                            Evolution: '演变', Context: '背景', Contrast: '对比',
                            Dialogue: '对话', Causality: '因果', Parallel: '并行',
                            Outcome: '成果', Proximity: '邻近', Similarity: '相似',
                            Redemption: '救赎', Transformation: '转折', Echo: '呼应',
                            DeepDive: '深度', Expansion: '延伸', Cycle: '闭环',
                            Conflict: '冲突', Tribute: '致敬',
                        };

                        return (
                            <React.Fragment key={attraction.id}>
                                {/* 连接线段 (在两个节点之间) - 附带 RelationType 文字 */}
                                {index > 0 && (
                                    <div className="flex-shrink-0 flex flex-col items-center justify-center relative" style={{ width: '100px' }}>
                                        {/* 获取上一个节点到当前节点的关系 */}
                                        {(() => {
                                            const prevAttraction = sortedAttractions[index - 1];
                                            const prevConnection = prevAttraction?.connections.find(c => c.target_id === attraction.id);
                                            return prevConnection && (
                                                <span
                                                    className="text-[10px] tracking-widest font-bold mb-1 whitespace-nowrap"
                                                    style={{ color: `${visual.accent}70` }}
                                                >
                                                    {relationLabels[prevConnection.relation_type] || prevConnection.relation_type}
                                                </span>
                                            );
                                        })()}
                                        <svg width="100" height="40" viewBox="0 0 100 40" className="overflow-visible">
                                            <line
                                                x1="0" y1="20" x2="100" y2="20"
                                                stroke={visual.accent}
                                                strokeWidth="2"
                                                strokeDasharray="6 4"
                                                opacity={0.4}
                                            />
                                            {/* 流动光点 */}
                                            <circle r="3" fill={visual.accent} opacity="0.8">
                                                <animateMotion dur="2s" repeatCount="indefinite" path="M0,20 L100,20" />
                                            </circle>
                                        </svg>
                                    </div>
                                )}

                                {/* 节点卡片 */}
                                <motion.div
                                    className={`timeline-node ${visited ? 'node-visited' : 'node-unvisited'}`}
                                    initial={{ opacity: 0, scale: 0.8, y: isEven ? 20 : -20 }}
                                    animate={{ opacity: 1, scale: 1, y: 0 }}
                                    transition={{
                                        delay: 0.8 + index * 0.15,
                                        duration: 0.6,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                    style={{ width: '340px' }}
                                >
                                    <Link href={`/attraction/${attraction.id}`}>
                                        <div
                                            className="relative group cursor-pointer rounded-none overflow-hidden"
                                            style={{
                                                background: `linear-gradient(135deg, ${visual.atmosphere}dd 0%, ${visual.atmosphere}99 100%)`,
                                                border: `1px solid ${visited ? visual.accent : visual.accent + '30'}`,
                                                boxShadow: visited
                                                    ? `0 0 30px ${visual.glowRgba}, 0 12px 32px rgba(0,0,0,0.4)`
                                                    : `0 8px 24px rgba(0,0,0,0.3)`,
                                                transition: 'all 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
                                            }}
                                        >
                                            {/* 节点顶部: 状态指示灯 */}
                                            <div className="flex items-center justify-between px-6 pt-5 pb-3">
                                                <div
                                                    className="w-3 h-3 rounded-full"
                                                    style={{
                                                        background: visited ? visual.accent : `${visual.accent}30`,
                                                        boxShadow: visited
                                                            ? `0 0 8px ${visual.accent}, 0 0 16px ${visual.glowRgba}`
                                                            : 'none',
                                                    }}
                                                />
                                                <span
                                                    className="text-xs tracking-widest font-medium"
                                                    style={{ color: `${visual.accent}60` }}
                                                >
                                                    {visited ? '已点亮' : '未探索'}
                                                </span>
                                            </div>

                                            {/* 序号水印 */}
                                            <div
                                                className="absolute -right-2 -bottom-4 font-display select-none pointer-events-none"
                                                style={{
                                                    fontSize: '8rem',
                                                    color: visual.accent,
                                                    opacity: visited ? 0.08 : 0.03,
                                                    lineHeight: 1,
                                                    fontFamily: 'var(--display)',
                                                }}
                                            >
                                                {chineseNumbers[index]}
                                            </div>

                                            {/* 内容 */}
                                            <div className="px-6 pb-6 relative z-10">
                                                <h3
                                                    className="text-xl font-serif font-bold mb-3 transition-colors duration-300 tracking-wide"
                                                    style={{
                                                        color: visited ? visual.accent : '#f5f0e6',
                                                    }}
                                                >
                                                    {attraction.name}
                                                </h3>

                                                <div
                                                    className="w-12 h-px mb-3"
                                                    style={{
                                                        background: `linear-gradient(90deg, ${visual.accent}, transparent)`,
                                                        opacity: 0.6,
                                                    }}
                                                />

                                                {/* core_value: 一句话精髓 */}
                                                {attraction.core_value && (
                                                    <p
                                                        className="text-sm font-bold leading-relaxed mb-3"
                                                        style={{ color: `${visual.accent}cc` }}
                                                    >
                                                        「{attraction.core_value}」
                                                    </p>
                                                )}

                                                <p
                                                    className="text-sm leading-relaxed mb-4 line-clamp-2"
                                                    style={{ color: 'rgba(245,240,230,0.55)' }}
                                                >
                                                    {attraction.historical_significance}
                                                </p>

                                                <div className="flex items-center justify-between">
                                                    <span
                                                        className="text-xs tracking-wider"
                                                        style={{ color: `${visual.accent}40` }}
                                                    >
                                                        {attraction.location.transport}
                                                    </span>
                                                    <span
                                                        className="flex items-center gap-1.5 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                                        style={{ color: visual.accent }}
                                                    >
                                                        踏入
                                                        <svg className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                                        </svg>
                                                    </span>
                                                </div>

                                                {/* 连接数 */}
                                                {attraction.connections.length > 0 && (
                                                    <div
                                                        className="mt-4 pt-3 flex items-center gap-2"
                                                        style={{ borderTop: `1px solid ${visual.accent}15` }}
                                                    >
                                                        <svg className="w-3.5 h-3.5" style={{ color: `${visual.accent}50` }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                                                        </svg>
                                                        <span className="text-xs" style={{ color: `${visual.accent}50` }}>
                                                            {attraction.connections.length} 条历史连接
                                                        </span>
                                                    </div>
                                                )}
                                            </div>

                                            {/* Hover 高亮边框 */}
                                            <div
                                                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                                                style={{
                                                    boxShadow: `inset 0 0 30px ${visual.glowRgba}`,
                                                }}
                                            />
                                        </div>
                                    </Link>
                                </motion.div>
                            </React.Fragment>
                        );
                    })}

                    {/* 末尾留白 */}
                    <div className="flex-shrink-0 w-20" />
                </div>
            </div>

            {/* === 底部脉络说明 === */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="relative z-10 px-6 md:px-12 pb-20 mt-12"
            >
                <div
                    className="max-w-4xl mx-auto p-10 relative overflow-hidden"
                    style={{
                        border: `1px solid ${visual.accent}25`,
                        background: `linear-gradient(135deg, ${visual.atmosphere}e0 0%, ${visual.atmosphere}99 100%)`,
                    }}
                >
                    <div
                        className="absolute top-0 right-0 w-64 h-64 opacity-10"
                        style={{ background: `radial-gradient(circle at center, ${visual.accent} 0%, transparent 70%)` }}
                    />
                    <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2" style={{ borderColor: `${visual.accent}40` }} />
                    <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2" style={{ borderColor: `${visual.accent}40` }} />

                    <div className="flex items-start gap-6 relative z-10">
                        <div
                            className="w-14 h-14 flex items-center justify-center flex-shrink-0 border-2"
                            style={{
                                borderColor: visual.accent,
                                color: visual.accent,
                                boxShadow: `0 0 20px ${visual.glowRgba}`
                            }}
                        >
                            <span className="text-2xl font-serif">史</span>
                        </div>
                        <div>
                            <h3 className="text-2xl font-serif font-bold mb-4 tracking-wider" style={{ color: visual.accent }}>
                                历史脉络概览
                            </h3>
                            <p className="leading-relaxed text-lg" style={{ color: `${visual.accent}80` }}>
                                {metadata.coreNarrative}——{metadata.description}
                            </p>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* 底部装饰 */}
            <div className="relative z-10 text-center pb-16">
                <div className="ornate-divider w-64 mx-auto mb-6" />
                <p className="text-sm tracking-[0.3em]" style={{ color: `${visual.accent}40` }}>
                    {metadata.displayName}
                </p>
                <div className="mt-4 text-xs tracking-widest" style={{ color: `${visual.accent}20` }}>
                    ◆ ◆ ◆
                </div>
            </div>
        </div>
    );
};
