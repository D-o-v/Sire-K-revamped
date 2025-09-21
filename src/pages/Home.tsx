import { Helmet } from 'react-helmet-async';
import { Hero } from '@/components/sections/Hero';
import { Solutions } from '@/components/sections/Solutions';
import { AnimatedBackground } from '@/components/common/AnimatedBackground';
import { useLocation } from '@/hooks/useLocation';

export function Home() {
  const location = useLocation();
  
  return (
    <>
      <Helmet>
        <title>Sire-K Consulting — Secure Communications, Smart Bookings</title>
        <meta
          name="description"
          content="Sire-K Consulting provides VeSS Voice & SMS Security for telecoms and Verev AI-powered reservations for hospitality. Enterprise-grade solutions for modern businesses."
        />
        <meta name="keywords" content="voice security, SMS security, AI reservations, telecom security, booking system, enterprise solutions" />
        <link rel="canonical" href="https://sire-k.com/" />
        <meta property="og:title" content="Sire-K Consulting — Secure Communications, Smart Bookings" />
        <meta property="og:description" content="Enterprise voice security and AI-powered booking solutions. Transform your communications and hospitality operations." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://sire-k.com/" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Sire-K Consulting — Secure Communications, Smart Bookings" />
        <meta name="twitter:description" content="Enterprise voice security and AI-powered booking solutions." />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Sire-K Consulting",
            "url": "https://sire-k.com",
            "logo": "https://sire-k.com/logo.png",
            "description": "Enterprise voice security and AI-powered booking solutions",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": location.address,
              "addressLocality": location.city,
              "addressCountry": location.country === 'Canada' ? 'CA' : 'NG'
            },
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": location.phone,
              "contactType": "customer service",
              "email": "contact@sire-k.com"
            }
          })}
        </script>
      </Helmet>

      <AnimatedBackground />
      
      <main className="relative z-10">
        <Hero />
        <Solutions />
      </main>
    </>
  );
}