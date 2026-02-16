import { Theme } from '@/types';

export interface ThemeVisualConfig {
    atmosphere: string;       // 底色
    accent: string;            // 强调色
    aux: string;               // 辅助色
    glowRgba: string;         // 发光色 rgba
    fogGradient: string;      // 雾气渐变
    heroOverlay: string;     // Hero 蒙版渐变
    heroFallback: string;    // Hero 无图回退
    heroImagePlaceholder: string; // 占位提示文案
}

export const themeVisuals: Record<Theme, ThemeVisualConfig> = {
    'Maritime Silk Road': {
        atmosphere: '#051E3E',
        accent: '#D4AF37',
        aux: '#7FBBAD',
        glowRgba: 'rgba(212, 175, 55, 0.35)',
        fogGradient: 'radial-gradient(ellipse at 30% 80%, rgba(5,30,62,0.8) 0%, rgba(0,60,120,0.15) 40%, transparent 70%)',
        heroOverlay: 'linear-gradient(180deg, rgba(5,30,62,0.85) 0%, rgba(5,30,62,0.6) 40%, rgba(5,30,62,0.92) 100%)',
        heroFallback: 'linear-gradient(135deg, #051E3E 0%, #0a0a0a 60%, #051E3E 100%)',
        heroImagePlaceholder: '海丝主题背景图',
    },
    'Innovation': {
        atmosphere: '#1A1E23',
        accent: '#00F0FF',
        aux: '#E0E8EF',
        glowRgba: 'rgba(0, 240, 255, 0.25)',
        fogGradient: 'radial-gradient(ellipse at 70% 60%, rgba(0,240,255,0.08) 0%, rgba(26,30,35,0.5) 50%, transparent 70%)',
        heroOverlay: 'linear-gradient(180deg, rgba(26,30,35,0.9) 0%, rgba(26,30,35,0.6) 40%, rgba(26,30,35,0.95) 100%)',
        heroFallback: 'linear-gradient(135deg, #1A1E23 0%, #0a0a0a 60%, #1A1E23 100%)',
        heroImagePlaceholder: '创新文化主题背景图',
    },
    'Lingnan Culture': {
        atmosphere: '#2F3A35',
        accent: '#C63628',
        aux: '#D4A840',
        glowRgba: 'rgba(198, 54, 40, 0.3)',
        fogGradient: 'radial-gradient(ellipse at 50% 70%, rgba(47,58,53,0.8) 0%, rgba(198,54,40,0.08) 40%, transparent 70%)',
        heroOverlay: 'linear-gradient(180deg, rgba(47,58,53,0.88) 0%, rgba(47,58,53,0.6) 40%, rgba(47,58,53,0.92) 100%)',
        heroFallback: 'linear-gradient(135deg, #2F3A35 0%, #0a0a0a 60%, #2F3A35 100%)',
        heroImagePlaceholder: '岭南文化主题背景图',
    },
    'Red Tourism': {
        atmosphere: '#121212',
        accent: '#E60012',
        aux: '#8A8A8A',
        glowRgba: 'rgba(230, 0, 18, 0.3)',
        fogGradient: 'radial-gradient(ellipse at 40% 90%, rgba(230,0,18,0.1) 0%, rgba(18,18,18,0.6) 40%, transparent 70%)',
        heroOverlay: 'linear-gradient(180deg, rgba(18,18,18,0.9) 0%, rgba(18,18,18,0.55) 40%, rgba(18,18,18,0.95) 100%)',
        heroFallback: 'linear-gradient(135deg, #121212 0%, #0a0a0a 60%, #1a0000 100%)',
        heroImagePlaceholder: '红色革命主题背景图',
    },
};

export const getThemeVisual = (theme: Theme): ThemeVisualConfig => {
    return themeVisuals[theme] || themeVisuals['Maritime Silk Road'];
};
