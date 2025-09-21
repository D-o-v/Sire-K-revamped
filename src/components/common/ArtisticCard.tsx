import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ArtisticCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  accent?: 'telecom' | 'booking' | 'neutral';
}

export function ArtisticCard({ 
  children, 
  className, 
  delay = 0,
  accent = 'neutral'
}: ArtisticCardProps) {
  const accents = {
    telecom: 'border-l-4 border-l-primary/60',
    booking: 'border-r-4 border-r-secondary/60', 
    neutral: 'border-t-2 border-t-muted-foreground/40'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: delay + 0.8 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={cn(
        'relative glass-dark rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300',
        accents[accent],
        className
      )}
    >
      {/* Subtle artistic accent */}
      <div className="absolute top-4 right-4 w-2 h-2 bg-muted-foreground/30 rounded-full" />
      
      {children}
      
      {/* Corner detail */}
      <div className="absolute bottom-0 left-0 w-8 h-8 border-l-2 border-b-2 border-border/40 rounded-bl-2xl" />
    </motion.div>
  );
}