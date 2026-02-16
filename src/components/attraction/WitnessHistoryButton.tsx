'use client';

import React, { useState, useCallback, useRef } from 'react';
import { Theme } from '@/types';
import { getThemeVisual } from '@/config/themeVisuals';
import { useHistory } from '@/context/HistoryContext';
import { motion, AnimatePresence } from 'framer-motion';

interface WitnessHistoryButtonProps {
    attractionId: string;
    attractionName: string;
    theme: Theme;
}

// 生成粒子数据
function generateParticles(count: number) {
    return Array.from({ length: count }, (_, i) => ({
        id: i,
        angle: (360 / count) * i + Math.random() * 30 - 15,
        distance: 80 + Math.random() * 120,
        size: 2 + Math.random() * 4,
        duration: 0.6 + Math.random() * 0.6,
        delay: Math.random() * 0.15,
    }));
}

export const WitnessHistoryButton: React.FC<WitnessHistoryButtonProps> = ({
    attractionId,
    attractionName,
    theme,
}) => {
    const visual = getThemeVisual(theme);
    const { isWitnessed, witnessAttraction } = useHistory();
    const witnessed = isWitnessed(attractionId);
    const [showParticles, setShowParticles] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);
    const btnRef = useRef<HTMLButtonElement>(null);

    const handleWitness = useCallback(() => {
        if (witnessed) return;

        witnessAttraction(attractionId);
        setShowParticles(true);

        // 粒子效果结束后显示确认
        setTimeout(() => {
            setShowParticles(false);
            setShowConfirm(true);
        }, 1200);

        setTimeout(() => {
            setShowConfirm(false);
        }, 3500);
    }, [witnessed, attractionId, witnessAttraction]);

    const particles = generateParticles(24);

    return (
        <section
            className="py-16 px-6 relative"
            style={{
                background: `linear-gradient(180deg, ${visual.atmosphere}cc 0%, ${visual.atmosphere} 100%)`,
            }}
        >
            <div className="max-w-5xl mx-auto text-center relative">
                {/* 装饰线 */}
                <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    className="w-32 h-px mx-auto mb-10"
                    style={{ background: `linear-gradient(90deg, transparent, ${visual.accent}50, transparent)` }}
                />

                {/* 提示词 */}
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-sm tracking-widest mb-8"
                    style={{ color: `${visual.accent}50` }}
                >
                    {witnessed ? '您已收录此段历史' : '将此段历史收入您的图谱'}
                </motion.p>

                {/* 按钮容器 */}
                <div className="relative inline-block">
                    {/* 粒子爆发层 */}
                    <AnimatePresence>
                        {showParticles && (
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-50">
                                {particles.map((p) => {
                                    const rad = (p.angle * Math.PI) / 180;
                                    const tx = Math.cos(rad) * p.distance;
                                    const ty = Math.sin(rad) * p.distance;

                                    return (
                                        <motion.div
                                            key={p.id}
                                            initial={{
                                                opacity: 1,
                                                x: 0,
                                                y: 0,
                                                scale: 1,
                                            }}
                                            animate={{
                                                opacity: 0,
                                                x: tx,
                                                y: ty,
                                                scale: 0,
                                            }}
                                            exit={{ opacity: 0 }}
                                            transition={{
                                                duration: p.duration,
                                                delay: p.delay,
                                                ease: [0.22, 1, 0.36, 1],
                                            }}
                                            className="absolute rounded-full"
                                            style={{
                                                width: p.size,
                                                height: p.size,
                                                background: visual.accent,
                                                boxShadow: `0 0 6px ${visual.accent}, 0 0 12px ${visual.glowRgba}`,
                                            }}
                                        />
                                    );
                                })}
                            </div>
                        )}
                    </AnimatePresence>

                    {/* 主按钮 */}
                    <motion.button
                        ref={btnRef}
                        onClick={handleWitness}
                        whileHover={witnessed ? {} : { scale: 1.05 }}
                        whileTap={witnessed ? {} : { scale: 0.95 }}
                        className={`witness-btn ${witnessed ? 'witnessed' : ''}`}
                        style={{
                            borderColor: visual.accent,
                            color: witnessed ? visual.atmosphere : visual.accent,
                            ['--theme-accent' as string]: visual.accent,
                        }}
                        disabled={witnessed}
                    >
                        <span className="relative z-10 flex items-center gap-3">
                            {witnessed ? (
                                <>
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                                    </svg>
                                    已点亮 · 已收录进历史图谱
                                </>
                            ) : (
                                <>
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                                    </svg>
                                    见证此段历史
                                </>
                            )}
                        </span>
                    </motion.button>
                </div>

                {/* 确认消息 */}
                <AnimatePresence>
                    {showConfirm && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="mt-6 font-serif text-lg tracking-wider"
                            style={{ color: visual.accent }}
                        >
                            「{attractionName}」已收录进历史图谱
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* 底部装饰 */}
                <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    className="w-32 h-px mx-auto mt-10"
                    style={{ background: `linear-gradient(90deg, transparent, ${visual.accent}30, transparent)` }}
                />
            </div>
        </section>
    );
};
