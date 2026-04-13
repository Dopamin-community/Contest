import React from 'react';
import { cn } from '../lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'trust' | 'purple';
  className?: string;
  key?: string | number;
}

export default function Badge({ children, variant = 'secondary', className }: BadgeProps) {
  const variants = {
    primary: 'bg-primary text-black',
    secondary: 'bg-surface-hover text-text-muted',
    purple: 'bg-secondary/20 text-secondary border border-secondary/30',
    outline: 'border border-white/10 text-text-muted',
    trust: 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
  };

  return (
    <span className={cn("px-2.5 py-1 rounded-lg text-[11px] font-bold", variants[variant], className)}>
      {children}
    </span>
  );
}
