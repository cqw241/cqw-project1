'use client';

import React, { useState, useMemo } from 'react';
import { Attraction, Theme } from '@/types';
import { themeMetadata } from '@/data/attractions';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface ThemeAttractionsListProps {
    attractions: Attraction[];
    theme: Theme;
}

export const ThemeAttractionsList: React.FC<ThemeAttractionsListProps> = ({
    attractions,
    theme,
}) => {
    const [hoveredId, setHoveredId] = useState<string | null>(null);
    const metadata = themeMetadata[theme];

    const sortedByConnections = useMemo(() => {
        return [...attractions].sort(
            (a, b) => b.connections.length - a.connections.length
        );
    }, [attractions]);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1]
            },
        },
    };

    const chineseNumbers = ['壹', '贰', '叁', '肆', '伍', '陆', '柒', '捌', '玖', '拾', '拾壹', '拾贰'];

    const themeGlows: Record<string, string> = {
        'Maritime Silk Road': 'rgba(30,90,150,0.3)',
        'Innovation': 'rgba(135,206,235,0.2)',
        'Lingnan Culture': 'rgba(212,175,55,0.3)',
        'Red Tourism': 'rgba(139,0,0,0.4)',
    };

    return (
        <div className="min-h-screen relative bg-gradient-to-b from-[#0a0a0a] via-[#1a1a1a] to-[#0d0d0d]">
            {/* 背景装饰 */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px]"
                    style={{
                        background: `radial-gradient(ellipse at center, ${themeGlows[theme] || 'rgba(212,175,55,0.2)'} 0%, transparent 60%)`
                    }}
                />
                <div className="absolute left-8 top-40 bottom-40 w-px bg-gradient-to-b from-transparent via-amber-700/20 to-transparent" />
                <div className="absolute right-8 top-40 bottom-40 w-px bg-gradient-to-b from-transparent via-amber-700/20 to-transparent" />
            </div>

            <div className="max-w-6xl mx-auto px-6 py-20 relative z-10">
                {/* 主题头部 */}
                <motion.header
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    className="mb-20"
                >
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-amber-600/60 hover:text-amber-500 text-sm font-medium mb-10 group transition-colors"
                    >
                        <svg className="w-5 h-5 group-hover:-translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 17L3 12m0 0l4-5m-4 5h18" />
                        </svg>
                        <span className="tracking-wider">返回首页</span>
                    </Link>

                    <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="w-32 h-px mb-8 bg-gradient-to-r from-amber-600 to-transparent"
                    />

                    <div className="flex items-start gap-8 mb-8">
                        <div
                            className="w-2 h-32 flex-shrink-0"
                            style={{
                                background: `linear-gradient(180deg, ${metadata.color} 0%, transparent 100%)`,
                                boxShadow: `0 0 20px ${metadata.color}40`
                            }}
                        />
                        <div>
                            <motion.h1
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4, duration: 0.8 }}
                                className="hero-title mb-6"
                                style={{
                                    background: `linear-gradient(180deg, #D4AF37 0%, ${metadata.color} 100%)`,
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
                                transition={{ delay: 0.6, duration: 0.8 }}
                                className="text-lg text-amber-100/60 max-w-2xl leading-relaxed"
                            >
                                {metadata.description}
                            </motion.p>
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 0.6 }}
                        className="flex items-center gap-12 mt-12 pt-8 border-t border-amber-700/30"
                    >
                        {[
                            { value: attractions.length, label: '历史景点' },
                            { value: attractions.reduce((sum, a) => sum + a.connections.length, 0), label: '历史连接' },
                            { value: attractions.filter((a) => a.connections.length > 0).length, label: '相互关联' },
                        ].map((stat, i) => (
                            <div key={i} className="text-center">
                                <div
                                    className="text-4xl font-serif font-bold mb-2"
                                    style={{ color: '#D4AF37', textShadow: '0 0 20px rgba(212,175,55,0.3)' }}
                                >
                                    {stat.value}
                                </div>
                                <div className="text-xs text-amber-600/60 tracking-widest uppercase">{stat.label}</div>
                            </div>
                        ))}
                    </motion.div>
                </motion.header>

                {/* 景点列表 */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="space-y-6"
                >
                    {sortedByConnections.map((attraction, index) => (
                        <motion.div
                            key={attraction.id}
                            variants={itemVariants}
                        >
                            <Link href={`/attraction/${attraction.id}`}>
                                <div
                                    className="group relative cursor-pointer overflow-hidden"
                                    onMouseEnter={() => setHoveredId(attraction.id)}
                                    onMouseLeave={() => setHoveredId(null)}
                                >
                                    <div
                                        className="relative p-8 bg-gradient-to-r from-[#1a1a1a] to-[#0d0d0d] border transition-all duration-500"
                                        style={{
                                            borderColor: hoveredId === attraction.id ? `${metadata.color}60` : 'rgba(212,175,55,0.15)',
                                            boxShadow: hoveredId === attraction.id
                                                ? `0 20px 50px rgba(0,0,0,0.4), 0 0 30px ${metadata.color}30`
                                                : '0 10px 30px rgba(0,0,0,0.2)'
                                        }}
                                    >
                                        <div className="absolute top-3 left-3 w-5 h-5 border-t border-l border-amber-600/30 group-hover:border-amber-500/50 transition-colors" />
                                        <div className="absolute top-3 right-3 w-5 h-5 border-t border-r border-amber-600/30 group-hover:border-amber-500/50 transition-colors" />
                                        <div className="absolute bottom-3 left-3 w-5 h-5 border-b border-l border-amber-600/30 group-hover:border-amber-500/50 transition-colors" />
                                        <div className="absolute bottom-3 right-3 w-5 h-5 border-b border-r border-amber-600/30 group-hover:border-amber-500/50 transition-colors" />

                                        <div className="flex items-start gap-8">
                                            <div className="flex-shrink-0 text-center">
                                                <span
                                                    className="text-5xl font-serif font-bold transition-all duration-500"
                                                    style={{
                                                        color: hoveredId === attraction.id ? metadata.color : 'rgba(212,175,55,0.2)',
                                                        textShadow: hoveredId === attraction.id ? `0 0 20px ${metadata.color}50` : 'none'
                                                    }}
                                                >
                                                    {chineseNumbers[index] || String(index + 1).padStart(2, '0')}
                                                </span>
                                            </div>

                                            <div className="flex-1">
                                                <div className="flex items-start justify-between mb-4">
                                                    <h3
                                                        className="text-2xl font-serif font-bold transition-colors duration-300"
                                                        style={{
                                                            color: hoveredId === attraction.id ? '#D4AF37' : '#f5f0e6'
                                                        }}
                                                    >
                                                        {attraction.name}
                                                    </h3>
                                                    {attraction.connections.length > 0 && (
                                                        <span
                                                            className="text-xs px-3 py-1.5 border tracking-wider"
                                                            style={{
                                                                borderColor: `${metadata.color}50`,
                                                                color: metadata.color,
                                                                backgroundColor: `${metadata.color}10`
                                                            }}
                                                        >
                                                            {attraction.connections.length} 连接
                                                        </span>
                                                    )}
                                                </div>

                                                <div
                                                    className="w-20 h-px mb-4 transition-all duration-500"
                                                    style={{
                                                        background: `linear-gradient(90deg, ${metadata.color}, transparent)`,
                                                        opacity: hoveredId === attraction.id ? 1 : 0.5
                                                    }}
                                                />

                                                <p className="text-amber-100/60 leading-relaxed mb-6">
                                                    {attraction.historical_significance}
                                                </p>

                                                <div className="flex items-center justify-between">
                                                    <span className="text-xs text-amber-600/40 tracking-wider">
                                                        {attraction.location.transport}
                                                    </span>
                                                    <span
                                                        className="flex items-center gap-2 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                                        style={{ color: '#D4AF37' }}
                                                    >
                                                        踏入历史
                                                        <svg className="w-4 h-4 group-hover:translate-x-2 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                                        </svg>
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </motion.div>

                {/* 主题脉络说明 */}
                {attractions.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="mt-24 relative"
                    >
                        <div
                            className="p-10 border relative overflow-hidden"
                            style={{
                                borderColor: `${metadata.color}30`,
                                background: 'linear-gradient(135deg, rgba(26,26,26,0.9) 0%, rgba(13,13,13,0.95) 100%)'
                            }}
                        >
                            <div
                                className="absolute top-0 right-0 w-64 h-64 opacity-10"
                                style={{
                                    background: `radial-gradient(circle at center, ${metadata.color} 0%, transparent 70%)`
                                }}
                            />

                            <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-amber-600/40" />
                            <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-amber-600/40" />

                            <div className="flex items-start gap-6 relative z-10">
                                <div
                                    className="w-14 h-14 flex items-center justify-center flex-shrink-0 border-2"
                                    style={{
                                        borderColor: metadata.color,
                                        color: metadata.color,
                                        boxShadow: `0 0 20px ${metadata.color}30`
                                    }}
                                >
                                    <span className="text-2xl font-serif">史</span>
                                </div>
                                <div>
                                    <h3 className="text-2xl font-serif font-bold text-amber-400 mb-4 tracking-wider">
                                        历史脉络概览
                                    </h3>
                                    <p className="text-amber-100/50 leading-relaxed text-lg">
                                        {metadata.coreNarrative}——{metadata.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* 底部装饰 */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-20 text-center"
                >
                    <div className="ornate-divider w-64 mx-auto mb-6" />
                    <p className="text-amber-600/40 text-sm tracking-[0.3em]">
                        {metadata.displayName}
                    </p>
                    <div className="mt-4 text-amber-700/30 text-xs tracking-widest">
                        ◆ ◆ ◆
                    </div>
                </motion.div>
            </div>
        </div>
    );
};
