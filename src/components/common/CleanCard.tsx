import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CleanCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function CleanCard({ children, className, delay = 0 }: CleanCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -2 }}
      className={cn(
        'bg-background/80 backdrop-blur-sm border border-border/50 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-300',
        className
      )}
    >
      {children}
    </motion.div>
  );
}