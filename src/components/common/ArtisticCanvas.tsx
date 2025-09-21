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
  Database,
  Cloud,
  Zap,
  Users
} from 'lucide-react';

const telecomIcons = [Shield, Phone, Wifi, Server, Lock, MessageSquare, Database];
const bookingIcons = [Calendar, Bot, Cloud, Zap, Users];

export function ArtisticCanvas() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Adaptive gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background/50 via-background/80 to-background/30" />
      
      {/* Bold telecom icons - strategically placed */}
      <motion.div
        className="absolute top-20 right-20 hidden lg:block"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 0.15, scale: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <Shield className="w-16 h-16 text-foreground/20" strokeWidth={1.5} />
      </motion.div>

      <motion.div
        className="absolute top-1/3 left-16 hidden lg:block"
        initial={{ opacity: 0, rotate: -45 }}
        animate={{ opacity: 0.12, rotate: 0 }}
        transition={{ duration: 1, delay: 1 }}
      >
        <Phone className="w-12 h-12 text-foreground/18" strokeWidth={1.5} />
      </motion.div>

      <motion.div
        className="absolute bottom-1/4 right-1/3 hidden lg:block"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 0.1, y: 0 }}
        transition={{ duration: 1, delay: 1.5 }}
      >
        <Wifi className="w-14 h-14 text-foreground/16" strokeWidth={1.5} />
      </motion.div>

      {/* Bold booking icons */}
      <motion.div
        className="absolute top-1/2 right-24 hidden lg:block"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 0.13, scale: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
      >
        <Calendar className="w-15 h-15 text-foreground/19" strokeWidth={1.5} />
      </motion.div>

      <motion.div
        className="absolute bottom-32 left-1/4 hidden lg:block"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 0.11, x: 0 }}
        transition={{ duration: 1, delay: 1.2 }}
      >
        <Bot className="w-13 h-13 text-foreground/17" strokeWidth={1.5} />
      </motion.div>

      {/* Graffiti-style lines and shapes */}
      <svg className="absolute inset-0 w-full h-full opacity-8">
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" className="[stop-color:hsl(var(--foreground))]" stopOpacity="0.1" />
            <stop offset="100%" className="[stop-color:hsl(var(--foreground))]" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        
        {/* Abstract connecting lines */}
        <motion.path
          d="M100,200 Q300,100 500,200 T900,200"
          fill="none"
          stroke="url(#lineGradient)"
          strokeWidth="2"
          strokeDasharray="5,5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, delay: 2 }}
        />
        
        <motion.path
          d="M200,400 Q600,300 800,400"
          fill="none"
          stroke="url(#lineGradient)"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2.5, delay: 2.5 }}
        />

        {/* Geometric shapes */}
        <motion.circle
          cx="150"
          cy="150"
          r="3"
          className="fill-foreground"
          fillOpacity="0.1"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 3 }}
        />
        
        <motion.rect
          x="700"
          y="300"
          width="8"
          height="8"
          className="fill-foreground"
          fillOpacity="0.08"
          transform="rotate(45 704 304)"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 3.2 }}
        />
      </svg>

      {/* Subtle floating elements */}
      <motion.div
        className="absolute top-1/4 left-1/2 w-2 h-2 bg-foreground/20 rounded-full"
        animate={{ y: [-5, 5, -5] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <motion.div
        className="absolute bottom-1/3 left-1/3 w-1 h-12 bg-foreground/15"
        animate={{ scaleY: [1, 1.2, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}