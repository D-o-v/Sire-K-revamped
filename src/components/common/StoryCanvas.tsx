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

export function StoryCanvas() {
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

      {/* Curved storytelling lines */}
      <svg className="absolute inset-0 w-full h-full opacity-8">
        <defs>
          <linearGradient id="storyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" className="[stop-color:hsl(var(--foreground))]" stopOpacity="0.08" />
            <stop offset="50%" className="[stop-color:hsl(var(--foreground))]" stopOpacity="0.12" />
            <stop offset="100%" className="[stop-color:hsl(var(--foreground))]" stopOpacity="0.06" />
          </linearGradient>
        </defs>
        
        {/* Flowing story curves */}
        <motion.path
          d="M50,300 Q200,150 400,250 T800,200 Q1000,150 1200,220"
          fill="none"
          stroke="url(#storyGradient)"
          strokeWidth="2"
          strokeDasharray="8,4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 4, delay: 2, ease: "easeInOut" }}
        />
        
        <motion.path
          d="M100,500 Q350,350 600,450 T1100,400"
          fill="none"
          stroke="url(#storyGradient)"
          strokeWidth="1.5"
          strokeDasharray="6,3"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3.5, delay: 2.5, ease: "easeInOut" }}
        />

        <motion.path
          d="M200,150 Q500,80 800,140 Q1000,100 1300,160"
          fill="none"
          stroke="url(#storyGradient)"
          strokeWidth="1"
          strokeDasharray="4,2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, delay: 3, ease: "easeInOut" }}
        />

        {/* Organic shapes telling the story */}
        <motion.circle
          cx="180"
          cy="200"
          r="4"
          className="fill-foreground"
          fillOpacity="0.08"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5, delay: 4 }}
        />
        
        <motion.ellipse
          cx="750"
          cy="350"
          rx="8"
          ry="4"
          className="fill-foreground"
          fillOpacity="0.06"
          transform="rotate(25 750 350)"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.6, delay: 4.2 }}
        />

        <motion.path
          d="M900,180 Q920,160 940,180 Q960,200 980,180"
          fill="none"
          stroke="url(#storyGradient)"
          strokeWidth="1.5"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1, delay: 4.5 }}
        />
      </svg>

      {/* Floating story elements */}
      <motion.div
        className="absolute top-1/4 left-1/2 w-2 h-2 bg-foreground/15 rounded-full"
        animate={{ 
          y: [-8, 8, -8],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      
      <motion.div
        className="absolute bottom-1/3 left-1/3 w-1 h-8 bg-foreground/10 rounded-full"
        animate={{ 
          scaleY: [1, 1.3, 1],
          opacity: [0.08, 0.15, 0.08]
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute top-2/3 right-1/4 w-3 h-1 bg-foreground/12 rounded-full"
        animate={{ 
          scaleX: [1, 1.5, 1],
          opacity: [0.1, 0.18, 0.1]
        }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}