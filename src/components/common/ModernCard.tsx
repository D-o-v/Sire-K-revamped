import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ModernCardProps {
  children: ReactNode;
  className?: string;
  variant?: 'glass' | 'solid' | 'gradient' | 'artistic';
  delay?: number;
  hover?: boolean;
}

export function ModernCard({ 
  children, 
  className, 
  variant = 'glass',
  delay = 0,
  hover = true
}: ModernCardProps) {
  const variants = {
    glass: 'bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl',
    solid: 'bg-background/95 border border-border shadow-xl',
    gradient: 'bg-gradient-to-br from-white/10 via-white/5 to-transparent backdrop-blur-xl border border-white/20',
    artistic: 'bg-gradient-to-br from-violet-500/5 via-background/90 to-emerald-500/5 backdrop-blur-xl border-l-2 border-t-2 border-primary/30 shadow-2xl'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      whileHover={hover ? { 
        scale: 1.02,
        y: -5,
        transition: { duration: 0.2 }
      } : {}}
      className={cn(
        'relative rounded-3xl p-8 overflow-hidden group cursor-pointer',
        variants[variant],
        className
      )}
    >
      {/* Artistic overlay */}
      {variant === 'artistic' && (
        <div className="absolute inset-0 opacity-20 pointer-events-none">
          <div className="absolute top-4 right-4 w-3 h-3 bg-primary/40 rounded-full" />
          <div className="absolute bottom-6 left-6 w-2 h-8 bg-gradient-to-t from-primary/30 to-transparent" />
          <div className="absolute top-1/2 right-8 w-6 h-px bg-primary/30 rotate-45" />
        </div>
      )}

      {/* Hover glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>

      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-primary/10 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.div>
  );
}