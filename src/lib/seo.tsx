import { Helmet } from 'react-helmet-async';

interface SEOHeadProps {
  title?: string;
  description?: string;
  canonical?: string;
  image?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
  structuredData?: object;
}

const DEFAULT_TITLE = 'Sire-K Consulting — Secure Voice, Smarter Bookings';
const DEFAULT_DESCRIPTION = 'Enterprise voice security and AI-powered booking solutions. VeSS protects telecom networks, Verev optimizes hospitality reservations.';
const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&h=630&fit=crop';
const SITE_URL = 'https://sire-k.com';

export function SEOHead({
  title,
  description = DEFAULT_DESCRIPTION,
  canonical,
  image = DEFAULT_IMAGE,
  type = 'website',
  noindex = false,
  structuredData,
}: SEOHeadProps) {
  const fullTitle = title ? `${title} | Sire-K Consulting` : DEFAULT_TITLE;
  const fullCanonical = canonical ? `${SITE_URL}${canonical}` : undefined;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      {noindex && <meta name="robots" content="noindex,nofollow" />}
      
      {fullCanonical && <link rel="canonical" href={fullCanonical} />}
      
      {/* OpenGraph */}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={image} />
      {fullCanonical && <meta property="og:url" content={fullCanonical} />}
      <meta property="og:site_name" content="Sire-K Consulting" />
      
      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
      
      {/* Structured Data */}
      {structuredData && (
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      )}
    </Helmet>
  );
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Sire-K Consulting",
  "url": SITE_URL,
  "logo": `${SITE_URL}/logo.png`,
  "description": "Enterprise voice security and AI-powered booking solutions",
  "foundingDate": "2023",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Lagos",
    "addressCountry": "NG"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+234-XXX-XXXX",
    "contactType": "customer service",
    "email": "contact@sire-k.com",
    "availableLanguage": "en"
  },
  "sameAs": [
    "https://twitter.com/sirek",
    "https://linkedin.com/company/sire-k",
    "https://github.com/sire-k"
  ]
};