'use client';

import React from 'react';
import { Theme } from '@/types';
import { themeMetadata } from '@/data/attractions';
import clsx from 'clsx';
import { motion } from 'framer-motion';

interface ThemeBadgeProps {
    theme: Theme;
    className?: string;
}

export const ThemeBadge: React.FC<ThemeBadgeProps> = ({ theme, className }) => {
    const metadata = themeMetadata[theme];
    if (!metadata) return null;

    return (
        <span className={clsx(metadata.badgeClass, className)}>
            {metadata.displayName}
        </span>
    );
};

interface HeroTitleProps {
    children: React.ReactNode;
    className?: string;
}

export const HeroTitle: React.FC<HeroTitleProps> = ({ children, className }) => (
    <h1 className={clsx('hero-title text-center mb-4', className)}>
        {children}
    </h1>
);

interface SectionTitleProps {
    children: React.ReactNode;
    className?: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
    children,
    className,
}) => (
    <h2 className={clsx('section-title mb-6', className)}>{children}</h2>
);

interface EvidenceCardProps {
    children: React.ReactNode;
    borderColor?: string;
}

export const EvidenceCard: React.FC<EvidenceCardProps> = ({
    children,
    borderColor = 'border-gray-300',
}) => (
    <div className={clsx('evidence-card', borderColor)}>
        {children}
    </div>
);

interface LogisticsWidgetProps {
    transport: string;
    address: string;
    distance?: number;
    expanded?: boolean;
    onToggle?: () => void;
}

export const LogisticsWidget: React.FC<LogisticsWidgetProps> = ({
    transport,
    address,
    distance,
    expanded = false,
    onToggle,
}) => {
    return (
        <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            transition={{ delay: 0.5, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-0 left-0 right-0 z-40"
            style={{
                background: 'linear-gradient(180deg, rgba(13,13,13,0.95) 0%, rgba(10,10,10,0.98) 100%)',
                borderTop: '1px solid rgba(212,175,55,0.2)'
            }}
        >
            <div className="max-w-5xl mx-auto px-6 py-4">
                <button
                    onClick={onToggle}
                    className="w-full text-left flex items-center justify-between py-3 group"
                >
                    <div className="flex items-center gap-5">
                        <div
                            className="w-10 h-10 flex items-center justify-center border border-amber-600/30 group-hover:border-amber-500 transition-colors"
                            style={{ boxShadow: '0 0 15px rgba(212,175,55,0.1)' }}
                        >
                            <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>

                        <div>
                            <span className="text-xs font-medium text-amber-600/60 tracking-widest block mb-1">
                                出行建议
                            </span>
                            {distance && (
                                <span className="text-sm text-amber-100/70">
                                    距当前位置约 {distance.toFixed(1)} km
                                </span>
                            )}
                        </div>
                    </div>

                    <motion.svg
                        animate={{ rotate: expanded ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                        className="w-5 h-5 text-amber-600/50"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={1.5}
                            d="M5 15l7-7 7 7"
                        />
                    </motion.svg>
                </button>

                <motion.div
                    initial={false}
                    animate={{
                        height: expanded ? 'auto' : 0,
                        opacity: expanded ? 1 : 0
                    }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                >
                    <div className="pt-4 pb-2 border-t border-amber-700/20">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="flex items-start gap-4">
                                <svg className="w-5 h-5 text-amber-600/50 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                                </svg>
                                <div>
                                    <span className="text-xs text-amber-600/40 block mb-1 tracking-wider">交通方式</span>
                                    <span className="text-amber-100/70">{transport}</span>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <svg className="w-5 h-5 text-amber-600/50 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                </svg>
                                <div>
                                    <span className="text-xs text-amber-600/40 block mb-1 tracking-wider">详细地址</span>
                                    <span className="text-amber-100/70">{address}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </motion.div>
    );
};
