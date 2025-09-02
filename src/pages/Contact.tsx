import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  Clock, 
  MapPin, 
  MessageSquare,
  Calendar,
  Zap,
  Shield
} from 'lucide-react';
import { ContactForm } from '@/components/forms/ContactForm';
import { GlassCard } from '@/components/common/GlassCard';
import { SectionHeader } from '@/components/common/SectionHeader';
import { WaterBorder } from '@/components/common/WaterBorder';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { SEOHead } from '@/lib/seo';

const contactMethods = [
  {
    icon: Mail,
    title: 'Email Us',
    description: 'Get a response within 4 hours',
    value: 'contact@sire-k.com',
    action: 'mailto:contact@sire-k.com',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Phone,
    title: 'Call Us',
    description: 'Mon-Fri 9-18, Sat 10-16',
    value: '+234 (0) 123-456-789',
    action: 'tel:+2340123456789',
    gradient: 'from-emerald-500 to-green-500',
  },
  {
    icon: Calendar,
    title: 'Book a Demo',
    description: '30-minute solution walkthrough',
    value: 'Schedule Now',
    action: '/contact',
    gradient: 'from-orange-500 to-red-500',
  },
];

const offices = [
  {
    city: 'Lagos',
    country: 'Nigeria',
    address: 'Victoria Island Business District',
    timezone: 'GMT+1',
    isHQ: true,
  },
  {
    city: 'London',
    country: 'United Kingdom',
    address: 'Canary Wharf Financial District',
    timezone: 'GMT+0',
    isHQ: false,
  },
];

const businessHours = [
  { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM WAT' },
  { day: 'Saturday', hours: '10:00 AM - 4:00 PM WAT' },
  { day: 'Sunday', hours: 'Emergency Support Only' },
];

const faqs = [
  {
    question: 'What is the typical implementation timeline?',
    answer: 'Most implementations take 4-12 weeks depending on complexity. VeSS integrations typically complete in 4-6 weeks, while Verev deployments average 6-8 weeks.',
  },
  {
    question: 'Do you offer 24/7 support?',
    answer: 'Yes, we provide 24/7 monitoring and emergency support for all enterprise clients. Standard support is available during business hours with 4-hour SLA.',
  },
  {
    question: 'Can we start with a pilot program?',
    answer: 'Absolutely! We recommend starting with a 30-day pilot to demonstrate ROI before full deployment. This includes real-world testing with your data and use cases.',
  },
  {
    question: 'What compliance certifications do you maintain?',
    answer: 'We maintain SOC 2 Type II, ISO 27001-ready processes, GDPR compliance, and industry-specific certifications for telecommunications and hospitality sectors.',
  },
];

export function Contact() {
  const [submittedForm, setSubmittedForm] = useState(false);

  const handleFormSubmit = async (data: any) => {
    // Here you would integrate with your backend API
    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API call
    setSubmittedForm(true);
  };

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "mainEntity": {
      "@type": "Organization",
      "name": "Sire-K Consulting",
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "telephone": "+234-XXX-XXXX",
          "contactType": "customer service",
          "email": "contact@sire-k.com",
          "availableLanguage": "en",
          "hoursAvailable": "Mo-Fr 09:00-18:00"
        },
        {
          "@type": "ContactPoint",
          "contactType": "emergency",
          "availableLanguage": "en",
          "hoursAvailable": "Su 00:00-24:00"
        }
      ]
    }
  };

  return (
    <>
      <SEOHead
        title="Contact Sire-K — Talk to Our Team"
        description="Get in touch with Sire-K Consulting for VeSS voice security or Verev booking solutions. 4-hour response time, enterprise support available."
        canonical="/contact"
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
                💬 Get in Touch
              </Badge>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold">
                <span className="bg-gradient-to-r from-violet-600 via-blue-600 to-emerald-600 bg-clip-text text-transparent">
                  Let's discuss
                </span>
                <br />
                <span className="text-foreground">your next project</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Ready to secure your voice infrastructure or transform your booking system? 
                Our experts are here to help you choose the right solution.
              </p>
            </motion.div>
          </div>
          <WaterBorder theme="gradient" />
        </section>

        {/* Contact Methods */}
        <section className="py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 justify-items-center max-w-4xl mx-auto">
              {contactMethods.map((method, index) => {
                const Icon = method.icon;
                return (
                  <motion.div
                    key={method.title}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                  >
                    <GlassCard className="text-center hover:scale-105 h-full">
                      <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-r ${method.gradient} flex items-center justify-center`}>
                        <Icon className="h-8 w-8 text-white" />
                      </div>
                      <h3 className="text-lg font-semibold mb-2">{method.title}</h3>
                      <p className="text-sm text-muted-foreground mb-4">{method.description}</p>
                      <Button
                        variant="outline"
                        className="w-full"
                        onClick={() => {
                          if (method.action.startsWith('mailto:') || method.action.startsWith('tel:')) {
                            window.location.href = method.action;
                          } else if (method.action.startsWith('/')) {
                            window.location.href = method.action;
                          }
                        }}
                      >
                        {method.value}
                      </Button>
                    </GlassCard>
                  </motion.div>
                );
              })}
            </div>
          </div>
          <WaterBorder theme="blue" />
        </section>

        {/* Main Contact Form */}
        <section className="py-24 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-background to-muted/20" />
          <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="asymmetric-grid items-start">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <div className="space-y-6 mb-8">
                  <h2 className="text-3xl font-bold">Send us a message</h2>
                  <p className="text-muted-foreground">
                    Tell us about your project and we'll get back to you within 4 hours during business hours.
                  </p>
                </div>
                <ContactForm onSubmit={handleFormSubmit} />
              </motion.div>

              {/* Business Info */}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="space-y-8"
              >
                {/* Business Hours */}
                <GlassCard>
                  <div className="flex items-center space-x-3 mb-4">
                    <Clock className="h-6 w-6 text-primary" />
                    <h3 className="text-xl font-semibold">Business Hours</h3>
                  </div>
                  <div className="space-y-3">
                    {businessHours.map((schedule) => (
                      <div key={schedule.day} className="flex justify-between">
                        <span className="text-muted-foreground">{schedule.day}</span>
                        <span className="font-medium">{schedule.hours}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                    <div className="flex items-center space-x-2">
                      <Shield className="h-4 w-4 text-emerald-500" />
                      <span className="text-sm text-emerald-600 dark:text-emerald-400">
                        Emergency support available 24/7 for enterprise clients
                      </span>
                    </div>
                  </div>
                </GlassCard>

                {/* Offices */}
                <GlassCard>
                  <div className="flex items-center space-x-3 mb-4">
                    <MapPin className="h-6 w-6 text-primary" />
                    <h3 className="text-xl font-semibold">Our Offices</h3>
                  </div>
                  <div className="space-y-4">
                    {offices.map((office) => (
                      <div key={`${office.city}-${office.country}`} className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <h4 className="font-semibold">{office.city}, {office.country}</h4>
                          {office.isHQ && <Badge variant="glass" className="text-xs">HQ</Badge>}
                        </div>
                        <p className="text-sm text-muted-foreground">{office.address}</p>
                        <p className="text-xs text-muted-foreground">{office.timezone}</p>
                      </div>
                    ))}
                  </div>
                </GlassCard>

                {/* Response Time */}
                <GlassCard>
                  <div className="flex items-center space-x-3 mb-4">
                    <Zap className="h-6 w-6 text-primary" />
                    <h3 className="text-xl font-semibold">Response Times</h3>
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">General Inquiries</span>
                      <span className="font-medium text-emerald-500">4 hours</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Sales Questions</span>
                      <span className="font-medium text-emerald-500">2 hours</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Technical Support</span>
                      <span className="font-medium text-emerald-500">1 hour</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Emergency</span>
                      <span className="font-medium text-orange-500">15 minutes</span>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            </div>
          </div>
          <WaterBorder theme="emerald" />
        </section>

        {/* FAQ Section */}
        <section className="py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              title="Frequently Asked Questions"
              description="Get quick answers to common questions about our solutions and services."
            />

            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
              {faqs.map((faq, index) => (
                <motion.div
                  key={faq.question}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <GlassCard>
                    <h3 className="text-lg font-semibold mb-3">{faq.question}</h3>
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </div>
          <WaterBorder theme="violet" />
        </section>
      </main>
    </>
  );
}