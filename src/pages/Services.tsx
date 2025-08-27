import { Helmet } from 'react-helmet-async';
import { Shield, Bot, ArrowRight, CheckCircle, Star, Users, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { GlassCard } from '@/components/common/GlassCard';
import { SectionHeader } from '@/components/common/SectionHeader';

const services = {
  vess: {
    id: 'vess',
    icon: Shield,
    name: 'VeSS',
    title: 'Voice & SMS Security Platform',
    description: 'Enterprise-grade voice and messaging security that stops fraud in real-time while ensuring regulatory compliance.',
    longDescription: 'VeSS is our comprehensive Voice & SMS Security platform designed specifically for telecommunications providers and large enterprises. It combines advanced AI-powered threat detection with robust compliance tools to protect your voice and messaging infrastructure.',
    features: [
      'Real-time fraud detection using AI/ML algorithms',
      'Advanced spam filtering with customizable rules',
      'DNC (Do Not Call) compliance automation',
      'Regulatory reporting and audit trails',
      'Custom policy engine with flexible rules',
      'Multi-tenant dashboard with role-based access',
      'API-first architecture with RESTful endpoints',
      'Real-time alerts and notifications',
    ],
    benefits: [
      'Reduce fraud losses by up to 90%',
      'Achieve regulatory compliance automatically',
      'Improve customer satisfaction scores',
      'Decrease operational overhead',
    ],
    useCases: [
      'Telecom carriers protecting subscriber networks',
      'Contact centers preventing spam calls',
      'Financial institutions securing voice channels',
      'Healthcare providers ensuring HIPAA compliance',
    ],
    pricing: 'Enterprise pricing starting at $10,000/month',
    gradient: 'from-red-500 via-orange-500 to-yellow-500',
  },
  verev: {
    id: 'verev',
    icon: Bot,
    name: 'Verev',
    title: 'AI-Powered Reservation System',
    description: 'Smart booking platform that maximizes occupancy, reduces no-shows, and delivers exceptional guest experiences.',
    longDescription: 'Verev transforms how hospitality and service businesses handle reservations through intelligent automation, predictive analytics, and seamless multi-channel integration.',
    features: [
      'Multi-channel booking (web, phone, chat, social)',
      'AI-powered availability optimization',
      'Smart confirmation and reminder system',
      'Dynamic pricing recommendations',
      'Guest preference learning and personalization',
      'Integration with major PMS systems',
      'Advanced analytics and reporting',
      'Mobile-responsive guest portal',
    ],
    benefits: [
      'Increase booking conversion by 35%',
      'Reduce no-shows by up to 50%',
      'Boost revenue per available room',
      'Improve guest satisfaction ratings',
    ],
    useCases: [
      'Hotels optimizing room bookings',
      'Restaurants managing table reservations',
      'Spas scheduling appointments',
      'Event venues coordinating bookings',
    ],
    pricing: 'SaaS pricing starting at $299/month per property',
    gradient: 'from-purple-500 via-blue-500 to-cyan-500',
  },
};

const comparisonData = [
  {
    feature: 'Target Market',
    vess: 'Telecoms & Enterprises',
    verev: 'Hospitality & Services',
  },
  {
    feature: 'Implementation',
    vess: 'API Integration',
    verev: 'SaaS Platform',
  },
  {
    feature: 'Deployment',
    vess: 'Cloud or On-Premise',
    verev: 'Cloud-Based',
  },
  {
    feature: 'Compliance',
    vess: 'TCPA, CAN-SPAM, GDPR',
    verev: 'PCI DSS, GDPR',
  },
];

export function Services() {
  return (
    <>
      <Helmet>
        <title>VeSS & Verev Solutions | Sire-K Consulting</title>
        <meta
          name="description"
          content="Discover VeSS voice & SMS security platform for telecoms and Verev AI-powered reservations for hospitality. Enterprise solutions that drive results."
        />
        <meta name="keywords" content="VeSS, Verev, voice security, SMS security, AI reservations, telecom solutions, hospitality technology" />
        <link rel="canonical" href="https://sire-k.com/services" />
        <meta property="og:title" content="VeSS & Verev Solutions | Sire-K Consulting" />
        <meta property="og:description" content="Enterprise voice security and AI-powered booking solutions for telecoms and hospitality." />
        <meta property="og:url" content="https://sire-k.com/services" />
      </Helmet>

      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 via-blue-600/10 to-emerald-600/10" />
          <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              subtitle="Our Solutions"
              title="Powerful platforms for modern enterprises"
              description="Choose the right solution for your business needs, or implement both for comprehensive digital transformation."
            />
          </div>
        </section>

        {/* Services Detail */}
        <section className="py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {Object.values(services).map((service, index) => {
              const Icon = service.icon;
              return (
                <div key={service.id} className="mb-32 last:mb-0" id={service.id}>
                  <div className={`asymmetric-grid items-center ${index % 2 === 1 ? 'flex-row-reverse' : ''}`}>
                    {/* Content */}
                    <motion.div
                      initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-100px' }}
                      transition={{ duration: 0.8 }}
                      className="space-y-6"
                    >
                      <div className="flex items-center space-x-4">
                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${service.gradient} flex items-center justify-center`}>
                          <Icon className="h-8 w-8 text-white" />
                        </div>
                        <div>
                          <Badge variant="glass" className="mb-2">{service.name}</Badge>
                          <h2 className="text-3xl font-bold">{service.title}</h2>
                        </div>
                      </div>

                      <p className="text-xl text-muted-foreground leading-relaxed">
                        {service.longDescription}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {service.features.slice(0, 4).map((feature) => (
                          <div key={feature} className="flex items-start space-x-3">
                            <CheckCircle className="h-5 w-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-col sm:flex-row gap-4">
                        <Link to="/contact">
                          <Button variant="gradient" className="magnetic-button">
                            Request Demo
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
                        </Link>
                        <Button variant="outline">
                          Download Datasheet
                        </Button>
                      </div>
                    </motion.div>

                    {/* Visual/Stats */}
                    <motion.div
                      initial={{ opacity: 0, x: index % 2 === 0 ? 40 : -40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: '-100px' }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                    >
                      <GlassCard className="text-center">
                        <div className="space-y-6">
                          <div className={`h-32 rounded-xl bg-gradient-to-r ${service.gradient} opacity-20 flex items-center justify-center`}>
                            <Icon className="h-16 w-16 text-foreground" />
                          </div>
                          
                          <div className="space-y-4">
                            <h3 className="text-xl font-semibold">Key Benefits</h3>
                            {service.benefits.map((benefit) => (
                              <div key={benefit} className="flex items-center space-x-3">
                                <Star className="h-4 w-4 text-yellow-500 flex-shrink-0" />
                                <span className="text-sm">{benefit}</span>
                              </div>
                            ))}
                          </div>

                          <div className="pt-4 border-t border-white/10">
                            <p className="text-sm font-medium text-primary">{service.pricing}</p>
                          </div>
                        </div>
                      </GlassCard>
                    </motion.div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Comparison Section */}
        <section className="py-24 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-background to-muted/20" />
          <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              title="Solution Comparison"
              description="Compare our solutions to find the perfect fit for your organization."
            />

            <div className="mt-16">
              <Tabs defaultValue="comparison" className="w-full">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="comparison">Comparison</TabsTrigger>
                  <TabsTrigger value="use-cases">Use Cases</TabsTrigger>
                  <TabsTrigger value="implementation">Implementation</TabsTrigger>
                </TabsList>

                <TabsContent value="comparison" className="mt-8">
                  <GlassCard>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-white/10">
                            <th className="text-left py-4 px-4">Feature</th>
                            <th className="text-center py-4 px-4">VeSS</th>
                            <th className="text-center py-4 px-4">Verev</th>
                          </tr>
                        </thead>
                        <tbody>
                          {comparisonData.map((row) => (
                            <tr key={row.feature} className="border-b border-white/5">
                              <td className="py-4 px-4 font-medium">{row.feature}</td>
                              <td className="py-4 px-4 text-center">{row.vess}</td>
                              <td className="py-4 px-4 text-center">{row.verev}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </GlassCard>
                </TabsContent>

                <TabsContent value="use-cases" className="mt-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {Object.values(services).map((service) => (
                      <GlassCard key={service.id}>
                        <h3 className="text-xl font-semibold mb-4">{service.name} Use Cases</h3>
                        <ul className="space-y-3">
                          {service.useCases.map((useCase) => (
                            <li key={useCase} className="flex items-start space-x-3">
                              <CheckCircle className="h-5 w-5 text-emerald-500 mt-0.5 flex-shrink-0" />
                              <span className="text-sm">{useCase}</span>
                            </li>
                          ))}
                        </ul>
                      </GlassCard>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="implementation" className="mt-8">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                      { title: 'Discovery', icon: Users, description: 'Understand your requirements and current infrastructure' },
                      { title: 'Demo & Pilot', icon: Star, description: 'Experience the solution with real data and use cases' },
                      { title: 'Rollout', icon: Clock, description: 'Full deployment with ongoing support and optimization' },
                    ].map((step, index) => {
                      const Icon = step.icon;
                      return (
                        <GlassCard key={step.title}>
                          <div className="text-center space-y-4">
                            <div className="w-12 h-12 mx-auto bg-gradient-to-r from-violet-600 to-blue-600 rounded-full flex items-center justify-center">
                              <Icon className="h-6 w-6 text-white" />
                            </div>
                            <div>
                              <h3 className="font-semibold mb-2">{step.title}</h3>
                              <p className="text-sm text-muted-foreground">{step.description}</p>
                            </div>
                          </div>
                        </GlassCard>
                      );
                    })}
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <GlassCard className="text-center max-w-4xl mx-auto">
              <div className="space-y-6">
                <h2 className="text-3xl font-bold">Ready to Get Started?</h2>
                <p className="text-lg text-muted-foreground">
                  Join industry leaders who trust Sire-K solutions to secure their operations and drive growth.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Link to="/contact">
                    <Button variant="gradient" size="lg" className="magnetic-button">
                      Schedule Consultation
                    </Button>
                  </Link>
                  <Button variant="outline" size="lg">
                    Download Case Studies
                  </Button>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>
      </main>
    </>
  );
}