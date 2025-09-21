import { motion } from 'framer-motion';
import { 
  Shield, 
  Phone, 
  Calendar, 
  Wifi, 
  Server, 
  Lock, 
  Bot, 
  MessageSquare,
  Headphones,
  Database,
  Cloud,
  Zap,
  Users,
  BarChart3
} from 'lucide-react';

interface IconClusterProps {
  type: 'telecom' | 'booking' | 'mixed';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const iconSets = {
  telecom: [Shield, Phone, Wifi, Server, Lock, MessageSquare, Headphones, Database],
  booking: [Calendar, Bot, Cloud, Zap, Users, BarChart3],
  mixed: [Shield, Calendar, Phone, Bot, Wifi, Cloud, Server, Zap]
};

export function IconCluster({ type, size = 'md', className = '' }: IconClusterProps) {
  const icons = iconSets[type];
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-6 h-6', 
    lg: 'w-8 h-8'
  };

  return (
    <div className={`relative ${className}`}>
      {icons.slice(0, 6).map((Icon, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: `${(i % 3) * 40}px`,
            top: `${Math.floor(i / 3) * 35}px`,
          }}
          initial={{ opacity: 0, scale: 0, rotate: -180 }}
          animate={{ 
            opacity: [0, 0.7, 0.4],
            scale: [0, 1.2, 1],
            rotate: [0, 180, 0]
          }}
          transition={{
            duration: 2 + i * 0.3,
            repeat: Infinity,
            delay: i * 0.2,
            ease: "easeInOut"
          }}
        >
          <div className="relative">
            <Icon className={`${sizeClasses[size]} text-primary/30`} />
            <div className="absolute inset-0 bg-primary/10 rounded-full blur-sm scale-150" />
          </div>
        </motion.div>
      ))}
    </div>
  );
}