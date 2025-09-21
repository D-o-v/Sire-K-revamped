import { useEffect, useState } from 'react';
import { Smartphone, Shield, AlertTriangle, CheckCircle, Eye, Zap, Calendar, Bot, MessageSquare, Users, Building2, Headphones, Lock, Wifi, ArrowRight } from 'lucide-react';

// Multiple storylines with human elements
const storylines = [
  {
    id: 'vess-flow',
    name: 'VeSS Security Flow',
    elements: [
      { icon: Users, x: 5, y: 15, size: 'w-6 h-6', delay: 0, duration: 4 },
      { icon: Smartphone, x: 15, y: 20, size: 'w-7 h-7', delay: 0.5, duration: 4 },
      { icon: MessageSquare, x: 30, y: 18, size: 'w-5 h-5', delay: 1, duration: 4 },
      { icon: Wifi, x: 45, y: 22, size: 'w-6 h-6', delay: 1.5, duration: 4 },
      { icon: Shield, x: 60, y: 20, size: 'w-8 h-8', delay: 2, duration: 4 },
      { icon: Eye, x: 75, y: 18, size: 'w-6 h-6', delay: 2.5, duration: 4 },
      { icon: CheckCircle, x: 90, y: 20, size: 'w-7 h-7', delay: 3, duration: 4 },
    ],
    paths: [
      { from: [15, 20], to: [30, 18], delay: 1 },
      { from: [30, 18], to: [45, 22], delay: 1.5 },
      { from: [45, 22], to: [60, 20], delay: 2 },
      { from: [60, 20], to: [75, 18], delay: 2.5 },
      { from: [75, 18], to: [90, 20], delay: 3 },
    ]
  },
  {
    id: 'verev-flow',
    name: 'Verev Booking Flow',
    elements: [
      { icon: Users, x: 10, y: 75, size: 'w-6 h-6', delay: 0, duration: 3.5 },
      { icon: Calendar, x: 25, y: 78, size: 'w-7 h-7', delay: 0.5, duration: 3.5 },
      { icon: Bot, x: 45, y: 76, size: 'w-6 h-6', delay: 1, duration: 3.5 },
      { icon: Building2, x: 65, y: 78, size: 'w-7 h-7', delay: 1.5, duration: 3.5 },
      { icon: CheckCircle, x: 85, y: 76, size: 'w-6 h-6', delay: 2, duration: 3.5 },
    ],
    paths: [
      { from: [25, 78], to: [45, 76], delay: 1 },
      { from: [45, 76], to: [65, 78], delay: 1.5 },
      { from: [65, 78], to: [85, 76], delay: 2 },
    ]
  },
  {
    id: 'threat-detection',
    name: 'Threat Detection',
    elements: [
      { icon: Smartphone, x: 8, y: 45, size: 'w-6 h-6', delay: 0, duration: 5 },
      { icon: AlertTriangle, x: 25, y: 42, size: 'w-7 h-7', delay: 1, duration: 5 },
      { icon: Shield, x: 45, y: 45, size: 'w-8 h-8', delay: 2, duration: 5 },
      { icon: Lock, x: 65, y: 43, size: 'w-6 h-6', delay: 3, duration: 5 },
      { icon: Headphones, x: 85, y: 45, size: 'w-7 h-7', delay: 4, duration: 5 },
    ],
    paths: [
      { from: [8, 45], to: [25, 42], delay: 1 },
      { from: [25, 42], to: [45, 45], delay: 2 },
      { from: [45, 45], to: [65, 43], delay: 3 },
      { from: [65, 43], to: [85, 45], delay: 4 },
    ]
  }
];

// Theme-aware colors
const getThemeColors = () => ({
  primary: 'text-blue-500/60 dark:text-blue-400/50',
  secondary: 'text-indigo-500/60 dark:text-indigo-400/50',
  accent: 'text-emerald-500/60 dark:text-emerald-400/50',
  warning: 'text-orange-500/60 dark:text-orange-400/50',
  success: 'text-green-500/60 dark:text-green-400/50',
  pathStroke: 'stroke-blue-300/30 dark:stroke-blue-500/20',
  shapeStroke: 'border-blue-200/20 dark:border-blue-600/15'
});

// Artistic shapes that don't interfere with content
const artisticShapes = [
  { type: 'circle', x: 2, y: 8, size: 60, rotation: 0 },
  { type: 'square', x: 92, y: 12, size: 40, rotation: 45 },
  { type: 'circle', x: 5, y: 85, size: 50, rotation: 0 },
  { type: 'square', x: 88, y: 88, size: 35, rotation: 30 },
  { type: 'circle', x: 95, y: 55, size: 45, rotation: 0 },
];

export function AnimatedBackground() {
  const [currentCycle, setCurrentCycle] = useState(0);
  const colors = getThemeColors();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentCycle(prev => (prev + 1) % storylines.length);
    }, 8000); // Switch storyline every 8 seconds

    return () => clearInterval(interval);
  }, []);

  const activeStoryline = storylines[currentCycle];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Subtle gradient that works with all themes */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/20 via-transparent to-indigo-50/20 dark:from-blue-950/10 dark:via-transparent dark:to-indigo-950/10" />
      
      {/* Animated storyline elements */}
      {activeStoryline.elements.map((element, index) => {
        const Icon = element.icon;
        const colorClass = index === 0 ? colors.accent : 
                          index < 3 ? colors.primary : 
                          index < 5 ? colors.secondary : colors.success;
        
        return (
          <div
            key={`${activeStoryline.id}-${index}`}
            className={`absolute transition-all duration-1000 ease-in-out`}
            style={{
              left: `${element.x}%`,
              top: `${element.y}%`,
              animation: `fadeInScale ${element.duration}s ease-in-out ${element.delay}s infinite`,
            }}
          >
            <Icon className={`${element.size} ${colorClass} drop-shadow-sm`} />
          </div>
        );
      })}
      
      {/* Animated flow paths */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {activeStoryline.paths.map((path, index) => {
          const [x1, y1] = path.from;
          const [x2, y2] = path.to;
          const midX = (x1 + x2) / 2;
          const midY = Math.min(y1, y2) - 2;
          
          return (
            <path
              key={`${activeStoryline.id}-path-${index}`}
              d={`M ${x1} ${y1} Q ${midX} ${midY} ${x2} ${y2}`}
              strokeWidth="0.15"
              fill="none"
              className={colors.pathStroke}
              strokeDasharray="1,1"
              style={{
                animation: `drawPath 2s ease-in-out ${path.delay}s infinite`,
              }}
            />
          );
        })}
      </svg>
      
      {/* Artistic shapes in corners and edges */}
      {artisticShapes.map((shape, index) => (
        <div
          key={`shape-${index}`}
          className={`absolute ${colors.shapeStroke} ${
            shape.type === 'circle' ? 'rounded-full' : 'rounded-lg'
          } transition-opacity duration-1000`}
          style={{
            left: `${shape.x}%`,
            top: `${shape.y}%`,
            width: `${shape.size}px`,
            height: `${shape.size}px`,
            transform: `rotate(${shape.rotation}deg)`,
            animation: `floatShape 6s ease-in-out ${index * 0.5}s infinite`,
          }}
        />
      ))}
      
      {/* Subtle network grid in empty spaces */}
      <div className="absolute inset-0 opacity-[0.02] dark:opacity-[0.04]">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(90deg, rgb(59 130 246 / 0.1) 1px, transparent 1px),
              linear-gradient(180deg, rgb(59 130 246 / 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </div>
      
      {/* Storyline indicator */}
      <div className="absolute bottom-4 right-4 flex space-x-2">
        {storylines.map((_, index) => (
          <div
            key={index}
            className={`w-2 h-2 rounded-full transition-all duration-500 ${
              index === currentCycle 
                ? 'bg-blue-400/60 dark:bg-blue-500/50' 
                : 'bg-gray-300/40 dark:bg-gray-600/30'
            }`}
          />
        ))}
      </div>
    </div>
  );
}