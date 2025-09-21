import { motion } from 'framer-motion';
import { 
  Users, 
  Target, 
  Zap, 
  Shield, 
  ArrowRight,
  CheckCircle2,
  Lightbulb,
  TrendingUp,
  Clock,
  MapPin
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { GlassCard } from '@/components/common/GlassCard';
import { SectionHeader } from '@/components/common/SectionHeader';
import { WaterBorder } from '@/components/common/WaterBorder';
import { Link } from 'react-router-dom';
import { SEOHead } from '@/lib/seo';
import { useLocation } from '@/hooks/useLocation';

const values = [
  {
    icon: Shield,
    title: 'Security First',
    description: 'Every solution we build prioritizes security, compliance, and data protection from the ground up.',
    gradient: 'from-red-500 to-orange-500',
  },
  {
    icon: Lightbulb,
    title: 'Innovation Driven',
    description: 'We leverage cutting-edge AI and automation to solve complex telecommunications and hospitality challenges.',
    gradient: 'from-yellow-500 to-amber-500',
  },
  {
    icon: Users,
    title: 'Client Focused',
    description: 'Your success is our success. We build long-term partnerships based on trust and measurable results.',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: TrendingUp,
    title: 'Results Oriented',
    description: 'We focus on delivering quantifiable business outcomes, not just technical implementations.',
    gradient: 'from-emerald-500 to-green-500',
  },
];

const timeline = [
  {
    year: 'Phase 1',
    title: 'Foundation',
    description: 'Sire-K Consulting established with a vision to secure voice communications and optimize booking systems.',
  },
  {
    year: 'Phase 2',
    title: 'VeSS Launch',
    description: 'Released our flagship Voice & SMS Security platform for enterprise telecommunications.',
  },
  {
    year: 'Phase 3',
    title: 'Verev Platform',
    description: 'Launched Verev AI-powered reservations platform, transforming hospitality booking experiences.',
  },
  {
    year: 'Phase 4',
    title: 'Global Expansion',
    description: 'Expanding our solutions across emerging markets with enterprise-grade security.',
  },
];



const process = [
  {
    phase: 'Discovery',
    icon: Users,
    duration: '1-2 weeks',
    description: 'Deep dive into your current infrastructure, pain points, and business objectives.',
    activities: [
      'Technical architecture review',
      'Stakeholder interviews',
      'Compliance assessment',
      'ROI analysis framework'
    ],
  },
  {
    phase: 'Demo & Pilot',
    icon: Zap,
    duration: '2-4 weeks',
    description: 'Hands-on demonstration with your real data and customized proof of concept.',
    activities: [
      'Live platform demonstration',
      'Custom pilot configuration',
      'Integration testing',
      'Performance benchmarking'
    ],
  },
  {
    phase: 'Implementation',
    icon: Target,
    duration: '4-12 weeks',
    description: 'Full deployment with phased rollout, training, and optimization.',
    activities: [
      'Production deployment',
      'Team training programs',
      'Monitoring setup',
      'Performance optimization'
    ],
  },
  {
    phase: 'Optimization',
    icon: TrendingUp,
    duration: 'Ongoing',
    description: 'Continuous improvement, feature updates, and strategic consultation.',
    activities: [
      '24/7 monitoring & support',
      'Regular performance reviews',
      'Feature enhancement',
      'Strategic consulting'
    ],
  },
];

export function About() {
  const location = useLocation();
  
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "mainEntity": {
      "@type": "Organization",
      "name": "Sire-K Consulting",
      "description": "Leading provider of voice security and AI-powered booking solutions",
      "industry": "Technology Consulting"
    }
  };

  return (
    <>
      <SEOHead
        title="About Sire-K — Mission, Expertise, Values"
        description="Learn about Sire-K Consulting's mission to secure voice communications and optimize booking systems. Meet our expert team and discover our proven methodology."
        canonical="/about"
        structuredData={structuredData}
      />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 via-blue-600/10 to-emerald-600/10" />
          <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center space-y-6"
            >
              <Badge variant="glass" className="px-4 py-2">
                🏢 About Sire-K Consulting
              </Badge>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold">
                <span className="bg-gradient-to-r from-violet-600 via-blue-600 to-emerald-600 bg-clip-text text-transparent">
                  Securing communications,
                </span>
                <br />
                <span className="text-foreground">optimizing experiences</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                We're not just another tech consultancy. We're the trusted partner that helps enterprises 
                secure their voice infrastructure and transform their booking systems with AI-powered innovation.
              </p>
            </motion.div>
          </div>
          <WaterBorder theme="gradient" />
        </section>

        {/* Mission & Vision */}
        <section className="py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="asymmetric-grid items-center">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-8"
              >
                <div className="space-y-6">
                  <h2 className="text-3xl font-bold">Our Mission</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    To empower telecommunications providers and hospitality businesses with security-first, 
                    AI-driven solutions that protect revenue, ensure compliance, and deliver exceptional 
                    customer experiences.
                  </p>
                </div>

                <div className="space-y-6">
                  <h2 className="text-3xl font-bold">Our Vision</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    A world where voice communications are inherently secure, spam-free, and compliant, 
                    while every booking interaction is intelligent, seamless, and conversion-optimized.
                  </p>
                </div>

                <div className="flex flex-wrap gap-4">
                  {['Enterprise Security', 'AI Innovation', 'Global Scale', 'Compliance Ready'].map((tag) => (
                    <Badge key={tag} variant="glass">{tag}</Badge>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="grid grid-cols-2 gap-6"
              >
                {[
                  { metric: '99.9%', label: 'Uptime SLA' },
                  { metric: '<3s', label: 'Response Time' },
                  { metric: '24/7', label: 'Monitoring' },
                  { metric: 'AI', label: 'Powered' },
                ].map((stat, index) => (
                  <GlassCard key={stat.label} className="text-center" delay={index * 0.1}>
                    <div className="text-3xl font-bold text-primary mb-2">{stat.metric}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </GlassCard>
                ))}
              </motion.div>
            </div>
          </div>
          <WaterBorder theme="violet" />
        </section>

        {/* Values */}
        <section className="py-24 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-background to-muted/20" />
          <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              title="Our Core Values"
              description="The principles that guide every decision we make and solution we build."
            />

            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <GlassCard className="h-full hover:scale-105">
                      <div className="flex items-start space-x-4">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${value.gradient} flex items-center justify-center flex-shrink-0`}>
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                          <p className="text-muted-foreground">{value.description}</p>
                        </div>
                      </div>
                    </GlassCard>
                  </motion.div>
                );
              })}
            </div>
          </div>
          <WaterBorder theme="blue" />
        </section>

        {/* Timeline */}
        <section className="py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              title="Our Journey"
              description="From startup to enterprise solution provider in the telecommunications and hospitality sectors."
            />

            <div className="mt-16">
              <div className="relative">
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-violet-600 via-blue-600 to-emerald-600"></div>
                <div className="space-y-12">
                  {timeline.map((item, index) => (
                    <motion.div
                      key={item.year}
                      initial={{ opacity: 0, x: -40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className="relative pl-12"
                    >
                      <div className="absolute left-0 w-8 h-8 bg-gradient-to-r from-violet-600 to-blue-600 rounded-full flex items-center justify-center">
                        <div className="w-3 h-3 bg-white rounded-full"></div>
                      </div>
                      <GlassCard>
                        <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-4">
                          <Badge variant="glass" className="w-fit">{item.year}</Badge>
                          <div>
                            <h3 className="text-xl font-semibold">{item.title}</h3>
                            <p className="text-muted-foreground mt-1">{item.description}</p>
                          </div>
                        </div>
                      </GlassCard>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <WaterBorder theme="emerald" />
        </section>

        {/* How We Work */}
        <section className="py-24 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-background to-muted/20" />
          <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              title="How We Work"
              description="Our proven methodology ensures successful implementations with minimal disruption to your operations."
            />

            <div className="mt-16">
              <Tabs defaultValue="discovery" className="w-full">
                <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4">
                  {process.map((phase) => (
                    <TabsTrigger key={phase.phase.toLowerCase()} value={phase.phase.toLowerCase()}>
                      {phase.phase}
                    </TabsTrigger>
                  ))}
                </TabsList>

                {process.map((phase) => {
                  const Icon = phase.icon;
                  return (
                    <TabsContent
                      key={phase.phase.toLowerCase()}
                      value={phase.phase.toLowerCase()}
                      className="mt-8"
                    >
                      <GlassCard>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                          <div className="space-y-6">
                            <div className="flex items-center space-x-4">
                              <div className="w-12 h-12 bg-gradient-to-r from-violet-600 to-blue-600 rounded-full flex items-center justify-center">
                                <Icon className="h-6 w-6 text-white" />
                              </div>
                              <div>
                                <h3 className="text-2xl font-bold">{phase.phase}</h3>
                                <div className="flex items-center space-x-2 mt-1">
                                  <Clock className="h-4 w-4 text-muted-foreground" />
                                  <span className="text-sm text-muted-foreground">{phase.duration}</span>
                                </div>
                              </div>
                            </div>
                            <p className="text-muted-foreground leading-relaxed">
                              {phase.description}
                            </p>
                          </div>

                          <div className="space-y-4">
                            <h4 className="font-semibold">Key Activities</h4>
                            <ul className="space-y-3">
                              {phase.activities.map((activity) => (
                                <li key={activity} className="flex items-start space-x-3">
                                  <CheckCircle2 className="h-5 w-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                                  <span className="text-sm">{activity}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </GlassCard>
                    </TabsContent>
                  );
                })}
              </Tabs>
            </div>
          </div>
          <WaterBorder theme="violet" />
        </section>

        {/* Office Location */}
        <section className="py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              title="Our Location"
              description="Visit us at our office or get in touch to discuss your project."
            />

            <div className="mt-16 max-w-2xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <GlassCard className="text-center">
                  <div className="flex items-center justify-center mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center">
                      <MapPin className="h-8 w-8 text-white" />
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center justify-center space-x-2">
                      <h3 className="text-2xl font-bold">{location.city}, {location.country}</h3>
                      {location.isHQ && <Badge variant="glass">Headquarters</Badge>}
                    </div>
                    <p className="text-muted-foreground">{location.address}</p>
                    <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
                      <span>{location.timezone}</span>
                      <span>•</span>
                      <span>{location.phone}</span>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            </div>
          </div>
          <WaterBorder theme="blue" />
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <GlassCard className="text-center max-w-4xl mx-auto">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold">Ready to Work with Us?</h2>
                <p className="text-lg text-muted-foreground">
                  Transform your business with enterprise-grade solutions designed for modern challenges.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/contact">
                    <Button variant="gradient" size="lg" className="magnetic-button">
                      Start a Conversation
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  <Link to="/services">
                    <Button variant="outline" size="lg">
                      Explore Our Solutions
                    </Button>
                  </Link>
                </div>
              </div>
            </GlassCard>
          </div>
          <WaterBorder theme="gradient" />
        </section>
      </main>
    </>
  );
}