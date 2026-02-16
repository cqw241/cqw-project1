'use client';

import React from 'react';
import { useHistory } from '@/context/HistoryContext';
import { motion } from 'framer-motion';
import { HomeProgressTree } from '@/components/home/HomeProgressTree';

export const ThemeGateway: React.FC = () => {
    const { totalWitnessed } = useHistory();

    return (
        <section className="min-h-screen relative overflow-hidden bg-[#0d0d0d]">
            {/* 大气背景 — 极低饱和度的暗色纹理 */}
            <div className="absolute inset-0 pointer-events-none">
                {/* 中心微光 */}
                <div
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px]"
                    style={{
                        background: 'radial-gradient(ellipse at center, rgba(212,175,55,0.06) 0%, transparent 70%)',
                    }}
                />

                {/* 左侧竖纹 */}
                <div className="absolute left-0 top-1/4 w-24 h-80 opacity-10">
                    <div
                        className="w-full h-full border-r border-amber-700/20"
                        style={{
                            backgroundImage:
                                'repeating-linear-gradient(0deg, transparent, transparent 24px, rgba(212,175,55,0.06) 24px, rgba(212,175,55,0.06) 25px)',
                        }}
                    />
                </div>

                {/* 右侧竖纹 */}
                <div className="absolute right-0 top-1/3 w-24 h-80 opacity-10">
                    <div
                        className="w-full h-full border-l border-amber-700/20"
                        style={{
                            backgroundImage:
                                'repeating-linear-gradient(0deg, transparent, transparent 24px, rgba(212,175,55,0.06) 24px, rgba(212,175,55,0.06) 25px)',
                        }}
                    />
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
                {/* ─── 标题区域 ─── */}
                <motion.header
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                    className="text-center mb-24 imperial-hero-plaque"
                >
                    {/* 顶部装饰线 */}
                    <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: 0.3, duration: 1 }}
                        className="w-48 h-px mx-auto mb-8 bg-gradient-to-r from-transparent via-amber-600/60 to-transparent"
                    />

                    {/* 印章装饰 */}
                    <motion.div
                        initial={{ scale: 0, rotate: -15 }}
                        animate={{ scale: 1, rotate: -3 }}
                        transition={{ delay: 0.5, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                        className="inline-flex items-center justify-center w-24 h-24 mb-10 border-4 border-red-800/70"
                        style={{
                            background: 'linear-gradient(135deg, rgba(139,0,0,0.15), rgba(80,0,0,0.1))',
                            boxShadow: '0 0 40px rgba(139,0,0,0.25), inset 0 0 20px rgba(139,0,0,0.1)',
                        }}
                    >
                        <span
                            className="text-red-600 text-4xl font-serif font-bold"
                            style={{ textShadow: '0 0 12px rgba(200,0,0,0.4)' }}
                        >
                            穗
                        </span>
                    </motion.div>

                    {/* 主标题 */}
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.8, duration: 1 }}
                        className="hero-title mb-8"
                    >
                        穗 · 史 纪
                    </motion.h1>

                    {/* 英文副标题 */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.2, duration: 0.8 }}
                        className="flex items-center justify-center gap-6 mb-10"
                    >
                        <span className="w-20 h-px bg-gradient-to-r from-transparent to-amber-600/40" />
                        <span className="text-amber-600/70 text-sm tracking-[0.4em] font-medium">
                            CANTON CHRONICLES
                        </span>
                        <span className="w-20 h-px bg-gradient-to-l from-transparent to-amber-600/40" />
                    </motion.div>

                    {/* 描述文字 */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.4, duration: 0.8 }}
                        className="text-xl text-stone-400 max-w-2xl mx-auto leading-relaxed tracking-wider font-serif"
                    >
                        基于地理位置的数字人文历史脉络图谱
                    </motion.p>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.6, duration: 0.8 }}
                        className="text-stone-500 mt-3 tracking-widest text-sm"
                    >
                        让每一次旅行，都成为一次穿越千年的历史对话
                    </motion.p>

                    {/* 见证进度指示器 */}
                    {totalWitnessed > 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 2, duration: 0.6 }}
                            className="mt-10 inline-flex items-center gap-3 px-5 py-2 border border-amber-700/30 text-amber-500/80 text-sm tracking-wider"
                            style={{ background: 'rgba(212,175,55,0.04)' }}
                        >
                            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
                            已见证 {totalWitnessed} 段历史
                        </motion.div>
                    )}

                    {/* 底部装饰线 */}
                    <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: 1.8, duration: 1 }}
                        className="w-64 h-px mx-auto mt-12 bg-gradient-to-r from-transparent via-amber-600/40 to-transparent"
                    />
                </motion.header>

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.8 }}
                    className="mb-10"
                >
                    <HomeProgressTree />
                </motion.div>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7, duration: 0.8 }}
                    className="text-center text-stone-500 tracking-wider mb-20"
                >
                    四脉尘封，待君唤醒。
                    每历一处见证，便重燃一寸流光。
                </motion.p>

                {/* ─── 设计理念 ─── */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1 }}
                    className="relative imperial-frame imperial-frame-section"
                >
                    <div className="imperial-frame-corner imperial-frame-corner-tl" />
                    <div className="imperial-frame-corner imperial-frame-corner-tr" />
                    <div className="imperial-frame-corner imperial-frame-corner-bl" />
                    <div className="imperial-frame-corner imperial-frame-corner-br" />

                    <div className="text-center mb-16 pt-6">
                        <motion.div
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true }}
                            className="ornate-divider w-96 mx-auto mb-8"
                        />
                        <h3 className="section-title">设计理念</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {[
                            {
                                num: '壹',
                                title: '去伪存真，直抵灵魂',
                                desc: '摒弃琐碎的数据堆砌，于浩如烟海的史料中，提炼那一句定乾坤的判词。\n一眼望去，不仅见其形，更见其在国史长河中不可替代的坐标。',
                                icon: '鉴',
                            },
                            {
                                num: '贰',
                                title: '草蛇灰线，因果相连',
                                desc: '历史并非孤立的碎片，而是流动的长河。\n打破地理的物理藩篱，以命运的因果为引，在时空经纬中织就一张有机的文明网络。',
                                icon: '脉',
                            },
                            {
                                num: '叁',
                                title: '提纲挈领，大开大合',
                                desc: '不为繁文缛节所累，唯取历史的脊梁。\n以最简练的笔触勾勒宏大叙事，细节按需舒卷，让每一次阅读都成为一场有秩序的深谈。',
                                icon: '构',
                            },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2, duration: 0.8 }}
                                className="relative p-8 group imperial-card-frame transition-all duration-500"
                                style={{
                                    background: 'linear-gradient(180deg, #161616 0%, #0d0d0d 100%)',
                                    boxShadow: '0 10px 40px rgba(0,0,0,0.3)',
                                }}
                            >
                                <div className="imperial-card-corner imperial-card-corner-tl" />
                                <div className="imperial-card-corner imperial-card-corner-tr" />
                                <div className="imperial-card-corner imperial-card-corner-bl" />
                                <div className="imperial-card-corner imperial-card-corner-br" />

                                {/* 大字装饰 */}
                                <div className="text-center mb-6">
                                    <span className="text-6xl font-serif text-stone-700/25 group-hover:text-stone-600/40 transition-colors duration-500">
                                        {item.icon}
                                    </span>
                                </div>

                                {/* 标题 */}
                                <h4 className="font-serif text-2xl font-bold text-amber-400/90 mb-4 text-center tracking-wider">
                                    {item.title}
                                </h4>

                                {/* 分隔线 */}
                                <div className="w-12 h-px mx-auto bg-gradient-to-r from-transparent via-amber-600/50 to-transparent mb-4" />

                                {/* 描述 */}
                                <p className="text-stone-500 leading-relaxed text-center">
                                    {item.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* 底部装饰 */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="mt-32 text-center"
                >
                    <div className="imperial-signature inline-flex flex-col items-center px-10 py-5">
                        <div className="ornate-divider w-80 mx-auto mb-6" />
                        <p className="text-stone-600 text-sm tracking-[0.3em]">
                            广州 · 两千年商都 · 岭南文化之都
                        </p>
                        <div className="mt-4 text-stone-700/30 text-xs tracking-widest">
                            ◆ ◆ ◆
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
