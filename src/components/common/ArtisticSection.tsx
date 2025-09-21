import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Shield, Calendar, Phone, Bot } from 'lucide-react';

interface ArtisticSectionProps {
  children: ReactNode;
  className?: string;
  theme?: 'telecom' | 'booking' | 'mixed';
}

export function ArtisticSection({ 
  children, 
  className = '',
  theme = 'mixed'
}: ArtisticSectionProps) {
  const getIcon = () => {
    switch (theme) {
      case 'telecom': return Shield;
      case 'booking': return Calendar;
      default: return Phone;
    }
  };

  const Icon = getIcon();

  return (
    <section className={`relative py-24 overflow-hidden ${className}`}>
      {/* Curved story elements */}
      <svg className="absolute inset-0 w-full h-full opacity-10">
        <defs>
          <linearGradient id={`sectionGradient-${theme}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" className="[stop-color:hsl(var(--foreground))]" stopOpacity="0.1" />
            <stop offset="100%" className="[stop-color:hsl(var(--foreground))]" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        
        <motion.path
          d="M0,100 Q200,50 400,100 T800,80"
          fill="none"
          stroke={`url(#sectionGradient-${theme})`}
          strokeWidth="1.5"
          strokeDasharray="6,3"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, delay: 0.5 }}
        />
      </svg>

      {/* Strategic icon placement */}
      <motion.div
        className="absolute top-16 right-16 hidden lg:block opacity-12"
        initial={{ scale: 0, rotate: -15 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <Icon className="w-12 h-12 text-foreground/15" strokeWidth={1} />
      </motion.div>



      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </section>
  );
}