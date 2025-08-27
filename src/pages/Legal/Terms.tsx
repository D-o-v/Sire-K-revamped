import { Helmet } from 'react-helmet-async';
import { FileText, Scale, Shield, AlertTriangle, Clock, RefreshCw } from 'lucide-react';
import { GlassCard } from '@/components/common/GlassCard';
import { Badge } from '@/components/ui/badge';
import { SEOHead } from '@/lib/seo';

const sections = [
  {
    id: 'acceptance',
    title: 'Acceptance of Terms',
    icon: FileText,
    content: `By accessing or using Sire-K Consulting services, including our VeSS and Verev platforms, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.

These terms apply to all users, including customers, partners, and visitors to our platforms. By creating an account or using our services, you represent that you are at least 18 years old and have the legal authority to enter into this agreement.`
  },
  {
    id: 'services',
    title: 'Our Services',
    icon: Shield,
    content: `Sire-K Consulting provides enterprise software solutions:

**VeSS (Voice & SMS Security Platform):**
- Real-time fraud detection and spam filtering
- Regulatory compliance monitoring
- API integrations for telecom operators
- Analytics and reporting dashboards

**Verev (AI-Powered Reservations):**
- Multi-channel booking management
- AI-driven availability optimization
- Automated confirmations and reminders
- Integration with hospitality systems

We reserve the right to modify, suspend, or discontinue any part of our services with reasonable notice to users.`
  },
  {
    id: 'user-obligations',
    title: 'User Responsibilities',
    icon: Scale,
    content: `As a user of our services, you agree to:

**Acceptable Use:**
- Use services only for legitimate business purposes
- Comply with all applicable laws and regulations
- Maintain accurate account information
- Protect your login credentials and API keys

**Prohibited Activities:**
- Attempting to breach our security measures
- Using services for illegal activities
- Interfering with other users' access
- Reverse engineering our software
- Sharing access credentials with unauthorized parties

Violation of these terms may result in immediate suspension or termination of your account.`
  },
  {
    id: 'data-privacy',
    title: 'Data Protection & Privacy',
    icon: Shield,
    content: `Data protection is fundamental to our service:

**Your Data Rights:**
- We process data only as necessary for service provision
- You retain ownership of all data you input
- Data is encrypted in transit and at rest
- We comply with GDPR, CCPA, and applicable privacy laws

**Data Processing:**
- Customer data is processed according to our Privacy Policy
- We implement appropriate technical and organizational measures
- Data is stored in secure, geographically distributed centers
- Regular security audits and compliance assessments are conducted

For detailed privacy practices, please review our Privacy Policy.`
  },
  {
    id: 'payment-terms',
    title: 'Payment & Billing',
    icon: RefreshCw,
    content: `Payment terms for our services:

**Billing Cycles:**
- Subscription fees are billed monthly or annually
- Usage-based charges are calculated monthly
- All fees are non-refundable unless otherwise specified

**Payment Methods:**
- Credit/debit cards, ACH transfers, wire transfers
- Payment is due within 30 days of invoice date
- Late payments may incur interest charges
- Failure to pay may result in service suspension

**Price Changes:**
- We may modify pricing with 30 days notice
- Existing contracts are honored for their duration
- Enterprise customers have dedicated pricing terms`
  },
  {
    id: 'limitation-of-liability',
    title: 'Limitation of Liability',
    icon: AlertTriangle,
    content: `**Service Level Agreement:**
- We strive for 99.9% uptime but cannot guarantee uninterrupted service
- Scheduled maintenance windows are communicated in advance
- Force majeure events are excluded from SLA calculations

**Liability Limitations:**
- Our liability is limited to the amount paid for services in the preceding 12 months
- We are not liable for indirect, incidental, or consequential damages
- This limitation applies regardless of the legal theory of liability

**Indemnification:**
- You agree to indemnify us against claims arising from your use of our services
- We will defend against claims that our services infringe third-party intellectual property rights`
  },
  {
    id: 'termination',
    title: 'Termination',
    icon: Clock,
    content: `**Termination by You:**
- You may terminate your account at any time with 30 days written notice
- Data export tools are available during the notice period
- Final billing includes usage through the termination date

**Termination by Us:**
- We may terminate for breach of terms with appropriate notice
- Immediate termination is reserved for security violations
- Upon termination, access to services ceases immediately

**Effect of Termination:**
- All rights and licenses granted under these terms cease
- Data retention follows our standard policies
- Survival clauses include confidentiality and limitation of liability`
  }
];

export function Terms() {
  return (
    <>
      <SEOHead
        title="Terms of Service"
        description="Terms of Service for Sire-K Consulting's VeSS and Verev platforms. Enterprise software terms and conditions."
        canonical="/terms"
        noindex
      />

      <main className="pt-20">
        {/* Hero */}
        <section className="py-24 relative">
          <div className="absolute inset-0 bg-gradient-to-br from-violet-600/5 via-blue-600/5 to-emerald-600/5" />
          <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-6">
              <Badge variant="glass" className="px-4 py-2">
                📋 Terms of Service
              </Badge>
              <h1 className="text-4xl md:text-5xl font-bold">
                Terms of Service
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                These terms govern your use of Sire-K Consulting services, including our 
                VeSS and Verev platforms.
              </p>
              <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
                <span>Last updated: January 2025</span>
                <span>•</span>
                <span>Effective: January 1, 2025</span>
              </div>
            </div>
          </div>
        </section>

        {/* Terms Content */}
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
                        <div className="flex-1">
                          <h2 className="text-2xl font-bold mb-4">{section.title}</h2>
                          <div className="prose prose-gray dark:prose-invert max-w-none">
                            {section.content.split('\n\n').map((paragraph, pIndex) => {
                              if (paragraph.startsWith('**') && paragraph.endsWith(':**')) {
                                return (
                                  <h3 key={pIndex} className="text-lg font-semibold mt-6 mb-3">
                                    {paragraph.replace(/\*\*/g, '').replace(':', '')}
                                  </h3>
                                );
                              }
                              return (
                                <p key={pIndex} className="text-muted-foreground leading-relaxed mb-4">
                                  {paragraph.split('\n').map((line, lIndex) => (
                                    <span key={lIndex}>
                                      {line.startsWith('- ') ? (
                                        <span className="block ml-4">• {line.substring(2)}</span>
                                      ) : line.startsWith('**') && line.endsWith('**') ? (
                                        <strong className="text-foreground">{line.replace(/\*\*/g, '')}</strong>
                                      ) : (
                                        line
                                      )}
                                      {lIndex < paragraph.split('\n').length - 1 && <br />}
                                    </span>
                                  ))}
                                </p>
                              );
                            })}
                          </div>
                        </div>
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
              <h2 className="text-2xl font-bold mb-4">Questions About These Terms?</h2>
              <p className="text-muted-foreground mb-6">
                Our legal team is available to clarify any aspects of our Terms of Service.
              </p>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold">Legal Department</h3>
                  <p className="text-sm text-muted-foreground">legal@sire-k.com</p>
                </div>
                <div>
                  <h3 className="font-semibold">Business Address</h3>
                  <p className="text-sm text-muted-foreground">
                    Victoria Island Business District<br />
                    Lagos, Nigeria
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold">Governing Law</h3>
                  <p className="text-sm text-muted-foreground">
                    These terms are governed by Nigerian law
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>
      </main>
    </>
  );
}