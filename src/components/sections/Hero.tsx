import { ArrowRight, Play, Shield, Zap, Users, Monitor, Cable } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArtisticCard } from '@/components/common/ArtisticCard';
import { WaterBorder } from '@/components/common/WaterBorder';

const stats = [
  { label: 'Uptime SLA', value: '99.9%', icon: Shield },
  { label: 'Load Time', value: '<3s', icon: Zap },
  { label: 'Security First', value: '24/7', icon: Users },
];



export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 via-blue-600/20 to-emerald-600/20 animate-gradient" />
      


      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="text-center space-y-8 relative z-10">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge variant="glass" className="text-sm px-4 py-2">
              🚀 Launching VeSS & Verev Solutions
            </Badge>
          </motion.div>

          {/* Main headline */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-4"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
              <span className="text-foreground">
                Secure communications.
              </span>
              <br />
              <span className="text-foreground">
                Smarter bookings.
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Sire-K delivers VeSS for telecom security and Verev for hospitality bookings — 
              two specialized solutions engineered for enterprise success.
            </p>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/contact">
              <Button variant="gradient" size="lg" className="text-lg px-8 py-6 magnetic-button">
                Talk to Us
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/services">
              <Button variant="glass" size="lg" className="text-lg px-8 py-6 magnetic-button">
                <Play className="mr-2 h-5 w-5" />
                Explore Services
              </Button>
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto mt-16"
          >
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <ArtisticCard key={stat.label} delay={0.1 * index} accent="neutral" className="text-center">
                  <div className="flex items-center justify-center mb-3">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-2xl font-bold text-foreground mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </ArtisticCard>
              );
            })}
          </motion.div>
        </div>
      </div>
      
      {/* Water border */}
      <WaterBorder theme="gradient" />
    </section>
  );
}