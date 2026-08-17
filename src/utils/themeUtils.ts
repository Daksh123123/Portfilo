import { AccentColor } from '../types';

export const ACCENT_CONFIGS: Record<
  AccentColor,
  {
    name: string;
    text: string;
    bg: string;
    bgHover: string;
    border: string;
    glow: string;
    badgeBg: string;
    badgeText: string;
    gradientFrom: string;
    hex: string;
  }
> = {
  cyan: {
    name: 'Electric Cyan',
    text: 'text-cyan-400',
    bg: 'bg-cyan-500',
    bgHover: 'hover:bg-cyan-400',
    border: 'border-cyan-500/30',
    glow: 'shadow-cyan-500/20',
    badgeBg: 'bg-cyan-500/10',
    badgeText: 'text-cyan-300',
    gradientFrom: 'from-cyan-500',
    hex: '#06b6d4',
  },
  emerald: {
    name: 'Neon Emerald',
    text: 'text-emerald-400',
    bg: 'bg-emerald-500',
    bgHover: 'hover:bg-emerald-400',
    border: 'border-emerald-500/30',
    glow: 'shadow-emerald-500/20',
    badgeBg: 'bg-emerald-500/10',
    badgeText: 'text-emerald-300',
    gradientFrom: 'from-emerald-500',
    hex: '#10b981',
  },
  violet: {
    name: 'Cyber Violet',
    text: 'text-violet-400',
    bg: 'bg-violet-500',
    bgHover: 'hover:bg-violet-400',
    border: 'border-violet-500/30',
    glow: 'shadow-violet-500/20',
    badgeBg: 'bg-violet-500/10',
    badgeText: 'text-violet-300',
    gradientFrom: 'from-violet-500',
    hex: '#8b5cf6',
  },
  amber: {
    name: 'Solar Amber',
    text: 'text-amber-400',
    bg: 'bg-amber-500',
    bgHover: 'hover:bg-amber-400',
    border: 'border-amber-500/30',
    glow: 'shadow-amber-500/20',
    badgeBg: 'bg-amber-500/10',
    badgeText: 'text-amber-300',
    gradientFrom: 'from-amber-500',
    hex: '#f59e0b',
  },
};
