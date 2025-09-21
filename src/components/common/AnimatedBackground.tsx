import { Smartphone, Shield, AlertTriangle, CheckCircle, Eye, Zap, Calendar, Bot, MessageSquare, ArrowRight, Wifi, Lock } from 'lucide-react';

// Story elements: Phone → Message/Call → Security Check → Flag/Allow → Track
const storyElements = [
  // Step 1: Phone origination
  { icon: Smartphone, x: '8%', y: '25%', size: 'w-8 h-8', color: 'text-blue-500', opacity: 0.7 },
  
  // Step 2: Communication flow (messages/calls)
  { icon: MessageSquare, x: '25%', y: '20%', size: 'w-6 h-6', color: 'text-cyan-500', opacity: 0.6 },
  { icon: Wifi, x: '35%', y: '30%', size: 'w-5 h-5', color: 'text-teal-400', opacity: 0.5 },
  
  // Step 3: Security monitoring center
  { icon: Shield, x: '50%', y: '25%', size: 'w-10 h-10', color: 'text-indigo-600', opacity: 0.8 },
  { icon: Eye, x: '48%', y: '35%', size: 'w-6 h-6', color: 'text-purple-500', opacity: 0.6 },
  
  // Step 4: Decision points (flag/allow)
  { icon: AlertTriangle, x: '70%', y: '20%', size: 'w-7 h-7', color: 'text-orange-500', opacity: 0.7 },
  { icon: CheckCircle, x: '70%', y: '35%', size: 'w-7 h-7', color: 'text-emerald-500', opacity: 0.7 },
  
  // Step 5: Tracking and monitoring
  { icon: Zap, x: '85%', y: '25%', size: 'w-6 h-6', color: 'text-yellow-500', opacity: 0.6 },
  
  // Verev booking elements (separate story)
  { icon: Calendar, x: '15%', y: '70%', size: 'w-8 h-8', color: 'text-emerald-600', opacity: 0.7 },
  { icon: Bot, x: '35%', y: '75%', size: 'w-7 h-7', color: 'text-teal-600', opacity: 0.6 },
  { icon: CheckCircle, x: '55%', y: '70%', size: 'w-6 h-6', color: 'text-green-500', opacity: 0.6 },
];

// Flow lines connecting the story elements
const flowPaths = [
  // Main VeSS flow: Phone → Security → Decision → Track
  { path: 'M 12,25 Q 30,22 48,25', stroke: 2, color: 'stroke-blue-400', opacity: 0.3 },
  { path: 'M 52,25 Q 65,22 68,25', stroke: 2, color: 'stroke-indigo-400', opacity: 0.3 },
  { path: 'M 72,25 Q 80,22 83,25', stroke: 2, color: 'stroke-purple-400', opacity: 0.3 },
  
  // Verev booking flow
  { path: 'M 19,70 Q 30,68 33,75', stroke: 1.5, color: 'stroke-emerald-400', opacity: 0.3 },
  { path: 'M 37,75 Q 48,72 53,70', stroke: 1.5, color: 'stroke-teal-400', opacity: 0.3 },
];

// Abstract artistic elements
const artisticShapes = [
  // Security monitoring circles
  { type: 'circle', x: '45%', y: '20%', size: '140px', color: 'border-indigo-200', opacity: 0.15 },
  { type: 'circle', x: '47%', y: '22%', size: '100px', color: 'border-purple-200', opacity: 0.1 },
  
  // Communication waves
  { type: 'circle', x: '20%', y: '15%', size: '80px', color: 'border-cyan-200', opacity: 0.12 },
  { type: 'circle', x: '22%', y: '17%', size: '60px', color: 'border-blue-200', opacity: 0.08 },
  
  // Decision diamonds
  { type: 'square', x: '68%', y: '18%', size: '60px', rotation: '45deg', color: 'border-orange-200', opacity: 0.1 },
  { type: 'square', x: '68%', y: '33%', size: '60px', rotation: '45deg', color: 'border-emerald-200', opacity: 0.1 },
  
  // Booking system elements
  { type: 'square', x: '30%', y: '65%', size: '80px', rotation: '15deg', color: 'border-emerald-200', opacity: 0.08 },
];

// Graffiti-style artistic lines
const graffittiLines = [
  // Network connection lines
  { path: 'M 0,40 Q 100,35 200,40 T 400,40', stroke: 1, color: 'stroke-slate-300', opacity: 0.15 },
  { path: 'M 600,60 Q 700,55 800,60 T 1000,60', stroke: 1, color: 'stroke-slate-300', opacity: 0.12 },
  
  // Data flow curves
  { path: 'M 100,80 Q 200,70 300,80 Q 400,90 500,80', stroke: 1.5, color: 'stroke-blue-200', opacity: 0.1 },
  { path: 'M 500,20 Q 600,10 700,20 Q 800,30 900,20', stroke: 1.5, color: 'stroke-purple-200', opacity: 0.1 },
];

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Clean gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-indigo-50/20 to-purple-50/30 dark:from-blue-950/10 dark:via-indigo-950/5 dark:to-purple-950/10" />
      
      {/* Story elements - communication security flow */}
      {storyElements.map((element, index) => {
        const Icon = element.icon;
        return (
          <div
            key={`story-${index}`}
            className="absolute animate-pulse"
            style={{
              left: element.x,
              top: element.y,
              opacity: element.opacity,
              animationDelay: `${index * 0.5}s`,
              animationDuration: '3s'
            }}
          >
            <Icon className={`${element.size} ${element.color}`} />
          </div>
        );
      })}
      
      {/* Flow paths showing the security monitoring story */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {flowPaths.map((path, index) => (
          <path
            key={`flow-${index}`}
            d={path.path}
            strokeWidth={path.stroke / 10}
            fill="none"
            className={path.color}
            style={{ opacity: path.opacity }}
            strokeDasharray="2,2"
          />
        ))}
      </svg>
      
      {/* Abstract artistic shapes */}
      {artisticShapes.map((shape, index) => (
        <div
          key={`shape-${index}`}
          className={`absolute border ${shape.color} ${
            shape.type === 'circle' ? 'rounded-full' : 'rounded-lg'
          }`}
          style={{
            left: shape.x,
            top: shape.y,
            width: shape.size,
            height: shape.size,
            transform: shape.rotation ? `rotate(${shape.rotation})` : undefined,
            opacity: shape.opacity,
          }}
        />
      ))}
      
      {/* Graffiti-style artistic lines */}
      <svg className="absolute inset-0 w-full h-full">
        {graffittiLines.map((line, index) => (
          <path
            key={`graffiti-${index}`}
            d={line.path}
            strokeWidth={line.stroke}
            fill="none"
            className={line.color}
            style={{ opacity: line.opacity }}
          />
        ))}
      </svg>
      
      {/* Subtle dot grid pattern */}
      <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06]">
        <div className="w-full h-full" style={{
          backgroundImage: 'radial-gradient(circle, rgb(99 102 241) 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }} />
      </div>
    </div>
  );
}