import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Shield, Calendar, Phone, Bot } from 'lucide-react';

const icons = [Shield, Calendar, Phone, Bot];

export function MinimalCanvas() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ 
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Subtle gradient */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          background: `radial-gradient(circle at ${mousePos.x}% ${mousePos.y}%, rgba(0, 0, 0, 0.02) 0%, transparent 50%)`
        }}
      />

      {/* Minimal floating icons */}
      {icons.map((Icon, i) => (
        <motion.div
          key={i}
          className="absolute opacity-10"
          initial={{ 
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
          }}
          animate={{
            y: [0, -20, 0],
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Icon className="w-6 h-6 text-foreground" />
        </motion.div>
      ))}

      {/* Simple geometric shapes */}
      <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-foreground/5 rounded-full" />
      <div className="absolute bottom-1/3 right-1/4 w-1 h-8 bg-foreground/5" />
      <div className="absolute top-1/2 right-1/3 w-4 h-4 border border-foreground/5 rotate-45" />
    </div>
  );
}