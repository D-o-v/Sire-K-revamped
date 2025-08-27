import { Helmet } from 'react-helmet-async';
import { Shield, Eye, Lock, Database, Users, Clock } from 'lucide-react';
import { GlassCard } from '@/components/common/GlassCard';
import { SectionHeader } from '@/components/common/SectionHeader';
import { Badge } from '@/components/ui/badge';
import { SEOHead } from '@/lib/seo';

const sections = [
  {
    id: 'information-we-collect',
    title: 'Information We Collect',
    icon: Database,
    content: [
      {
        subtitle: 'Information You Provide',
        items: [
          'Contact information (name, email, phone number)',
          'Company information and job title',
          'Account credentials and preferences',
          'Communication content (support tickets, feedback)',
          'Payment and billing information'
        ]
      },
      {
        subtitle: 'Automatically Collected Information',
        items: [
          'Device and browser information',
          'IP address and location data',
          'Website usage analytics',
          'Log files and performance data',
          'Cookies and similar technologies'
        ]
      }
    ]
  },
  {
    id: 'how-we-use-information',
    title: 'How We Use Your Information',
    icon: Users,
    content: [
      {
        subtitle: 'Service Provision',
        items: [
          'Provide and maintain our VeSS and Verev platforms',
          'Process transactions and manage accounts',
          'Provide customer support and technical assistance',
          'Send service-related communications'
        ]
      },
      {
        subtitle: 'Business Operations',
        items: [
          'Improve our products and services',
          'Conduct research and analytics',
          'Prevent fraud and ensure security',
          'Comply with legal obligations'
        ]
      }
    ]
  },
  {
    id: 'information-sharing',
    title: 'Information Sharing',
    icon: Eye,
    content: [
      {
        subtitle: 'We Never Sell Your Data',
        items: [
          'We do not sell, rent, or trade personal information',
          'Data is only shared as described in this policy',
          'We require contractual protections for any data sharing'
        ]
      },
      {
        subtitle: 'Limited Sharing Scenarios',
        items: [
          'Service providers who assist our operations',
          'Legal compliance and law enforcement requests',
          'Business transfers (with equivalent protections)',
          'Emergency situations to prevent harm'
        ]
      }
    ]
  },
  {
    id: 'data-security',
    title: 'Data Security',
    icon: Lock,
    content: [
      {
        subtitle: 'Technical Safeguards',
        items: [
          'End-to-end encryption for data in transit',
          'AES-256 encryption for data at rest',
          'Multi-factor authentication requirements',
          'Regular security audits and penetration testing'
        ]
      },
      {
        subtitle: 'Organizational Measures',
        items: [
          'Limited access on need-to-know basis',
          'Employee security training and background checks',
          'Incident response and notification procedures',
          'Regular compliance assessments'
        ]
      }
    ]
  },
  {
    id: 'your-rights',
    title: 'Your Privacy Rights',
    icon: Shield,
    content: [
      {
        subtitle: 'Data Subject Rights (GDPR/CCPA)',
        items: [
          'Right to access your personal information',
          'Right to correct inaccurate data',
          'Right to delete your data (right to be forgotten)',
          'Right to restrict or object to processing',
          'Right to data portability'
        ]
      },
      {
        subtitle: 'How to Exercise Rights',
        items: [
          'Email us at privacy@sire-k.com',
          'Use our online privacy portal',
          'Contact our Data Protection Officer',
          'Response within 30 days for most requests'
        ]
      }
    ]
  },
  {
    id: 'retention',
    title: 'Data Retention',
    icon: Clock,
    content: [
      {
        subtitle: 'Retention Periods',
        items: [
          'Account data: Duration of service + 7 years',
          'Support communications: 3 years after resolution',
          'Analytics data: 26 months (aggregated)',
          'Financial records: 7 years (legal requirement)'
        ]
      },
      {
        subtitle: 'Secure Deletion',
        items: [
          'Automated deletion after retention periods',
          'Secure wiping of all storage media',
          'Certificate of destruction available upon request',
          'Backup data purged within 90 days'
        ]
      }
    ]
  }
];

export function Privacy() {
  return (
    <>
      <SEOHead
        title="Privacy Policy"
        description="Learn how Sire-K Consulting protects your privacy and handles personal data. GDPR compliant with enterprise-grade security."
        canonical="/privacy"
        noindex
      />

      <main className="pt-20">
        {/* Hero */}
        <section className="py-24 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-600/5 via-blue-600/5 to-emerald-600/5" />
          <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-6">
              <Badge variant="glass" className="px-4 py-2">
                🔒 Privacy Policy
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold">
                Your privacy is our priority
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                We're committed to protecting your personal information with enterprise-grade security 
                and transparent data practices.
              </p>
              <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
                <span>Last updated: January 2025</span>
                <span>•</span>
                <span>Effective: January 1, 2025</span>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Summary */}
        <section className="py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <GlassCard className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-6">Privacy Policy Summary</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Shield className="h-6 w-6 text-emerald-500" />
                  </div>
                  <h3 className="font-semibold mb-2">We Don't Sell Data</h3>
                  <p className="text-sm text-muted-foreground">
                    Your information is never sold to third parties
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Lock className="h-6 w-6 text-blue-500" />
                  </div>
                  <h3 className="font-semibold mb-2">Enterprise Security</h3>
                  <p className="text-sm text-muted-foreground">
                    Bank-grade encryption and security measures
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-violet-500/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Users className="h-6 w-6 text-violet-500" />
                  </div>
                  <h3 className="font-semibold mb-2">Your Rights</h3>
                  <p className="text-sm text-muted-foreground">
                    Full control over your personal data
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>

        {/* Detailed Sections */}
        <section className="py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <div className="space-y-12">
              {sections.map((section, index) => {
                const Icon = section.icon;
                return (
                  <div key={section.id} id={section.id} className="scroll-mt-24">
                    <GlassCard>
                      <div className="flex items-start space-x-4 mb-6">
                        <div className="w-12 h-12 bg-gradient-to-r from-violet-600 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                          <Icon className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h2 className="text-2xl font-bold">{section.title}</h2>
                        </div>
                      </div>

                      <div className="space-y-6">
                        {section.content.map((subsection, subIndex) => (
                          <div key={subIndex}>
                            <h3 className="text-lg font-semibold mb-3">{subsection.subtitle}</h3>
                            <ul className="space-y-2">
                              {subsection.items.map((item, itemIndex) => (
                                <li key={itemIndex} className="flex items-start space-x-3">
                                  <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
                                  <span className="text-muted-foreground">{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </GlassCard>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-24 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-background to-muted/20" />
          <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
            <GlassCard className="max-w-2xl mx-auto text-center">
              <h2 className="text-2xl font-bold mb-4">Questions About Your Privacy?</h2>
              <p className="text-muted-foreground mb-6">
                Our Data Protection Officer is here to help with any privacy-related questions or requests.
              </p>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold">Privacy Officer</h3>
                  <p className="text-sm text-muted-foreground">privacy@sire-k.com</p>
                </div>
                <div>
                  <h3 className="font-semibold">Response Time</h3>
                  <p className="text-sm text-muted-foreground">Within 30 days for most requests</p>
                </div>
                <div>
                  <h3 className="font-semibold">Data Protection Registration</h3>
                  <p className="text-sm text-muted-foreground">ICO Registration: [Pending]</p>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>
      </main>
    </>
  );
}