import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useScrollReveal } from '@/hooks/useScrollReveal';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  animated?: boolean;
  hover?: boolean;
  delay?: number;
}

export const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  ({ className, children, animated = true, hover = true, delay = 0, ...props }, ref) => {
    const { ref: scrollRef, isVisible } = useScrollReveal();

    const baseClassName = cn(
      'glass dark:glass-dark rounded-2xl p-6 transition-all duration-300',
      hover && 'cursor-pointer',
      className
    );

    if (animated) {
      return (
        <motion.div
          ref={scrollRef as any}
          className={baseClassName}
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay }}
          whileHover={hover
            ? {
                y: -5,
                scale: 1.02,
                transition: { duration: 0.2, ease: 'easeOut' },
              }
            : undefined}
          {...(props as any)}
        >
          {children}
        </motion.div>
      );
    }

    return (
      <div
        ref={ref}
        className={baseClassName}
        {...props}
      >
        {children}
      </div>
    );
  }
);

GlassCard.displayName = 'GlassCard';