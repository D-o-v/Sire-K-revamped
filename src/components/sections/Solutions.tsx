import { Shield, Bot, ArrowRight, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { GlassCard } from '@/components/common/GlassCard';
import { SectionHeader } from '@/components/common/SectionHeader';
import { WaterBorder } from '@/components/common/WaterBorder';

const solutions = [
  {
    id: 'vess',
    icon: Shield,
    name: 'VeSS',
    title: 'Voice & SMS Security',
    description: 'Real-time Voice & SMS Security to cut fraud, tame spam, and prove compliance—built for telcos and large enterprises.',
    features: [
      'Real-time spam & fraud detection',
      'Policy & DNC compliance support',
      'Anomaly alerts and dashboards',
      'Simple API/connector approach',
    ],
    gradient: 'from-red-500 via-orange-500 to-yellow-500',
    link: '/services#vess',
  },
  {
    id: 'verev',
    icon: Bot,
    name: 'Verev',
    title: 'AI-Powered Reservations',
    description: 'AI-powered reservations that convert more guests and reduce no-shows with confirmations, reminders, and smart routing.',
    features: [
      'Multi-channel bookings (web, chat, voice)',
      'Smart confirmations & reminders',
      'Availability & capacity logic',
      'Insights that boost conversions',
    ],
    gradient: 'from-purple-500 via-blue-500 to-cyan-500',
    link: '/services#verev',
  },
];

export function Solutions() {
  return (
    <section className="py-24 relative">
      <div className="absolute inset-0 bg-gradient-to-br from-background to-muted/20" />
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          subtitle="Our Solutions"
          title="Cutting-edge technology for modern challenges"
          description="Two powerful platforms designed to transform how you handle voice security and reservation management."
        />

        <div className="mt-16 asymmetric-grid">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;
            return (
              <motion.div
                key={solution.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="group"
              >
                <GlassCard className="h-full hover:scale-105 transition-all duration-500">
                  {/* Header */}
                  <div className="relative overflow-hidden rounded-xl mb-6">
                    <div className={`h-24 bg-gradient-to-r ${solution.gradient} opacity-20 group-hover:opacity-30 transition-opacity`} />
                    <div className="absolute top-4 left-4">
                      <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${solution.gradient} flex items-center justify-center`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                    </div>
                    <div className="absolute top-4 right-4">
                      <Badge variant="glass">{solution.name}</Badge>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold">{solution.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {solution.description}
                    </p>

                    {/* Features */}
                    <ul className="space-y-2">
                      {solution.features.map((feature) => (
                        <li key={feature} className="flex items-start space-x-3">
                          <CheckCircle className="h-5 w-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    {/* CTA */}
                    <div className="pt-4">
                      <Link to={solution.link}>
                        <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                          Learn More
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-16"
        >
          <GlassCard className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4">Ready to Transform Your Operations?</h3>
            <p className="text-muted-foreground mb-6">
              Join leading enterprises who trust Sire-K to secure their communications and optimize their booking systems.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button variant="gradient" className="magnetic-button">
                  Request a Demo
                </Button>
              </Link>
              <Link to="/services">
                <Button variant="outline">
                  Compare Solutions
                </Button>
              </Link>
            </div>
          </GlassCard>
        </motion.div>
      </div>
      
      {/* Water border */}
      <WaterBorder theme="blue" />
    </section>
  );
}