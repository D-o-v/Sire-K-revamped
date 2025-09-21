import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const shapes = [
  'M12 2L2 7L12 12L22 7L12 2Z', // Diamond
  'M3 12C3 7.03 7.03 3 12 3S21 7.03 21 12 16.97 21 12 21 3 16.97 3 12Z', // Circle
  'M2 12L12 2L22 12L12 22L2 12Z', // Square rotated
  'M12 2L22 8.5V15.5L12 22L2 15.5V8.5L12 2Z', // Hexagon
];

const graffiti = [
  'M2 12C2 6.48 6.48 2 12 2S22 6.48 22 12 17.52 22 12 22 2 17.52 2 12ZM8 12L16 12M12 8L12 16',
  'M3 3L21 21M3 21L21 3',
  'M12 2L2 7L12 12L22 7L12 2ZM12 12V22',
  'M2 12H22M12 2V22M6 6L18 18M6 18L18 6',
];

export function ArtisticBackground() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Animated gradient mesh */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-blue-500/5 to-emerald-500/5 animate-pulse" />
      
      {/* Floating abstract shapes */}
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          initial={{ 
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            rotate: Math.random() * 360,
            scale: 0.5 + Math.random() * 0.5
          }}
          animate={{
            x: mousePos.x * (0.1 + i * 0.01),
            y: mousePos.y * (0.1 + i * 0.01),
            rotate: [0, 360],
          }}
          transition={{
            x: { type: "spring", stiffness: 50, damping: 20 },
            y: { type: "spring", stiffness: 50, damping: 20 },
            rotate: { duration: 20 + i * 2, repeat: Infinity, ease: "linear" }
          }}
        >
          <svg width="40" height="40" className="text-primary/10">
            <path d={shapes[i % shapes.length]} fill="currentColor" />
          </svg>
        </motion.div>
      ))}

      {/* Graffiti-style lines */}
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={`graffiti-${i}`}
          className="absolute"
          initial={{ 
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            opacity: 0.1
          }}
          animate={{
            x: [0, window.innerWidth],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 15 + i * 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <svg width="60" height="60" className="text-accent/20 stroke-2">
            <path d={graffiti[i % graffiti.length]} fill="none" stroke="currentColor" />
          </svg>
        </motion.div>
      ))}

      {/* Curved lines */}
      <svg className="absolute inset-0 w-full h-full">
        <defs>
          <linearGradient id="curveGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgb(139, 92, 246)" stopOpacity="0.1" />
            <stop offset="50%" stopColor="rgb(59, 130, 246)" stopOpacity="0.05" />
            <stop offset="100%" stopColor="rgb(16, 185, 129)" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <motion.path
          d="M0,100 Q400,50 800,100 T1600,100"
          fill="none"
          stroke="url(#curveGradient)"
          strokeWidth="2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 3, repeat: Infinity, repeatType: "reverse" }}
        />
        <motion.path
          d="M0,200 Q600,150 1200,200 T2400,200"
          fill="none"
          stroke="url(#curveGradient)"
          strokeWidth="1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 4, repeat: Infinity, repeatType: "reverse", delay: 1 }}
        />
      </svg>

      {/* Geometric grid overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="grid grid-cols-12 h-full">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="border-r border-primary/20" />
          ))}
        </div>
      </div>
    </div>
  );
}