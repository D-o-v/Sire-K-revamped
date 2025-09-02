import { motion } from 'framer-motion';

interface WaterBorderProps {
  className?: string;
  theme?: 'violet' | 'blue' | 'emerald' | 'gradient';
}

export function WaterBorder({ className = '', theme = 'violet' }: WaterBorderProps) {
  const colors = {
    violet: 'rgba(139, 92, 246, 0.2)',
    blue: 'rgba(59, 130, 246, 0.2)',
    emerald: 'rgba(16, 185, 129, 0.2)',
    gradient: 'url(#waterGradient)'
  };
  
  const color = colors[theme];
  return (
    <div className={`absolute bottom-0 left-0 right-0 overflow-hidden ${className}`}>
      <motion.svg
        width="100%"
        height="80"
        viewBox="0 0 1200 80"
        preserveAspectRatio="none"
        className="block water-animation"
      >
        <defs>
          <linearGradient id="waterGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(139, 92, 246, 0.2)" />
            <stop offset="50%" stopColor="rgba(59, 130, 246, 0.2)" />
            <stop offset="100%" stopColor="rgba(16, 185, 129, 0.2)" />
          </linearGradient>
        </defs>
        {/* Main water wave */}
        <motion.path
          d="M0,40 C120,20 240,60 360,35 C480,10 600,55 720,30 C840,5 960,50 1080,25 C1140,12 1170,18 1200,15 L1200,80 L0,80 Z"
          fill={color}
          fillOpacity="0.15"
          animate={{
            d: [
              "M0,40 C120,20 240,60 360,35 C480,10 600,55 720,30 C840,5 960,50 1080,25 C1140,12 1170,18 1200,15 L1200,80 L0,80 Z",
              "M0,35 C120,55 240,15 360,40 C480,65 600,20 720,45 C840,70 960,25 1080,50 C1140,63 1170,57 1200,60 L1200,80 L0,80 Z",
              "M0,50 C120,30 240,70 360,25 C480,0 600,45 720,20 C840,75 960,30 1080,55 C1140,42 1170,48 1200,45 L1200,80 L0,80 Z",
              "M0,40 C120,20 240,60 360,35 C480,10 600,55 720,30 C840,5 960,50 1080,25 C1140,12 1170,18 1200,15 L1200,80 L0,80 Z"
            ]
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        {/* Secondary wave */}
        <motion.path
          d="M0,50 C150,30 300,70 450,45 C600,20 750,65 900,40 C1050,15 1125,22 1200,25 L1200,80 L0,80 Z"
          fill={color}
          fillOpacity="0.08"
          animate={{
            d: [
              "M0,50 C150,30 300,70 450,45 C600,20 750,65 900,40 C1050,15 1125,22 1200,25 L1200,80 L0,80 Z",
              "M0,45 C150,65 300,25 450,50 C600,75 750,30 900,55 C1050,80 1125,73 1200,70 L1200,80 L0,80 Z",
              "M0,55 C150,35 300,75 450,30 C600,5 750,50 900,25 C1050,70 1125,47 1200,50 L1200,80 L0,80 Z",
              "M0,50 C150,30 300,70 450,45 C600,20 750,65 900,40 C1050,15 1125,22 1200,25 L1200,80 L0,80 Z"
            ]
          }}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
        {/* Foam layer */}
        <motion.path
          d="M0,60 C200,55 400,65 600,58 C800,52 1000,68 1200,62 L1200,80 L0,80 Z"
          fill={color}
          fillOpacity="0.04"
          animate={{
            d: [
              "M0,60 C200,55 400,65 600,58 C800,52 1000,68 1200,62 L1200,80 L0,80 Z",
              "M0,62 C200,67 400,57 600,64 C800,70 1000,54 1200,58 L1200,80 L0,80 Z",
              "M0,58 C200,53 400,63 600,56 C800,50 1000,66 1200,60 L1200,80 L0,80 Z",
              "M0,60 C200,55 400,65 600,58 C800,52 1000,68 1200,62 L1200,80 L0,80 Z"
            ]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.3
          }}
        />
      </motion.svg>
    </div>
  );
}