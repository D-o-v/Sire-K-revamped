import { ReactNode } from 'react';
import { IconCluster } from './IconCluster';
import { cn } from '@/lib/utils';

interface ModernSectionProps {
  children: ReactNode;
  className?: string;
  decorative?: boolean;
  iconType?: 'telecom' | 'booking' | 'mixed';
}

export function ModernSection({ 
  children, 
  className,
  decorative = true,
  iconType = 'mixed'
}: ModernSectionProps) {
  return (
    <section className={cn('relative py-24 overflow-hidden', className)}>
      {/* Background mesh */}
      <div className="absolute inset-0 bg-artistic-mesh opacity-50" />
      
      {/* Decorative elements */}
      {decorative && (
        <>
          <div className="absolute top-20 right-1/4 hidden lg:block opacity-60">
            <IconCluster type={iconType} size="md" />
          </div>
          <div className="absolute bottom-32 left-1/5 hidden lg:block opacity-40">
            <IconCluster type="mixed" size="sm" />
          </div>
          
          {/* Floating geometric shapes */}
          <div className="absolute top-1/3 left-10 w-4 h-4 bg-primary/20 rounded-full animate-float-gentle" />
          <div className="absolute bottom-1/4 right-20 w-6 h-6 bg-secondary/20 rotate-45 animate-pulse-modern" />
          <div className="absolute top-1/2 right-1/3 w-2 h-8 bg-gradient-to-t from-primary/30 to-transparent" />
        </>
      )}
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </section>
  );
}