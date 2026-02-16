import type { Config } from 'tailwindcss'

const config: Config = {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                // === 四大主题：底色 (Atmosphere) ===
                'maritime-atmo': '#051E3E',       // 深海蓝
                'innovation-atmo': '#1A1E23',     // 钛空灰
                'lingnan-atmo': '#2F3A35',        // 青砖黛
                'red-atmo': '#121212',             // 玄铁黑

                // === 四大主题：强调色 (Accent) ===
                'maritime-accent': '#D4AF37',     // 丝绸金
                'innovation-accent': '#00F0FF',   // 全息蓝
                'lingnan-accent': '#C63628',      // 朱砂红
                'red-accent': '#E60012',          // 曙光红

                // === 四大主题：辅助色 ===
                'maritime-aux': '#7FBBAD',        // 青瓷色
                'innovation-aux': '#E0E8EF',      // 透光白
                'lingnan-aux': '#D4A840',         // 满洲窗黄
                'red-aux': '#8A8A8A',             // 岩石灰

                // === 通用色彩系统 ===
                'ink': '#1a1a1a',
                'deep-ink': '#0d0d0d',
                'paper': '#faf8f5',
                'stone': '#e8e4df',
                'gold': '#D4AF37',
                'gold-light': '#F5DEB3',
                'vermilion': '#c41e3a',
            },
            fontFamily: {
                'serif': ['Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'serif'],
                'display': ['Ma Shan Zheng', 'Noto Serif SC', 'serif'],
                'sans': ['PingFang SC', 'Microsoft YaHei', 'sans-serif'],
            },
            animation: {
                'fade-in': 'fadeIn 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
                'ink-spread': 'inkSpread 0.6s cubic-bezier(0.22, 1, 0.36, 1)',
                'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
                'flow-line': 'flowLine 2s ease-in-out infinite',
                'particle-float': 'particleFloat 6s ease-in-out infinite',
                'breathe': 'breathe 4s ease-in-out infinite',
                'fog-drift': 'fogDrift 20s linear infinite',
            },
            keyframes: {
                pulseGlow: {
                    '0%, 100%': { opacity: '0.4', filter: 'blur(8px)' },
                    '50%': { opacity: '0.8', filter: 'blur(12px)' },
                },
                flowLine: {
                    '0%': { strokeDashoffset: '100' },
                    '100%': { strokeDashoffset: '0' },
                },
                particleFloat: {
                    '0%, 100%': { transform: 'translateY(0) scale(1)', opacity: '0.6' },
                    '50%': { transform: 'translateY(-20px) scale(1.1)', opacity: '1' },
                },
                breathe: {
                    '0%, 100%': { boxShadow: '0 0 20px currentColor' },
                    '50%': { boxShadow: '0 0 40px currentColor, 0 0 80px currentColor' },
                },
                fogDrift: {
                    '0%': { transform: 'translateX(-20%) translateY(5%)' },
                    '50%': { transform: 'translateX(10%) translateY(-5%)' },
                    '100%': { transform: 'translateX(-20%) translateY(5%)' },
                },
            },
            transitionTimingFunction: {
                'out-expo': 'cubic-bezier(0.22, 1, 0.36, 1)',
            },
            backgroundImage: {
                'paper-texture': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E\")",
            },
        },
    },
    plugins: [],
}
export default config
