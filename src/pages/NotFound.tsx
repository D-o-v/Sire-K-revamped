import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft, Search, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { GlassCard } from '@/components/common/GlassCard';
import { SEOHead } from '@/lib/seo';

const floatingElements = [
  { icon: '404', className: 'top-20 right-20 text-6xl font-bold text-primary/20' },
  { icon: '🔍', className: 'top-40 left-10 text-4xl' },
  { icon: '🤖', className: 'bottom-32 right-10 text-4xl' },
];

export function NotFound() {
  return (
    <>
      <SEOHead
        title="Page Not Found"
        description="The page you're looking for doesn't exist. Return to Sire-K Consulting homepage or contact us for help."
        canonical="/404"
        noindex
      />

      <main className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-600/10 via-blue-600/10 to-emerald-600/10" />
        
        {/* Floating elements */}
        {floatingElements.map((element, index) => (
          <motion.div
            key={index}
            className={`absolute hidden lg:block ${element.className}`}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ 
              delay: index * 0.2, 
              duration: 0.8, 
              ease: 'easeOut',
              repeat: Infinity,
              repeatType: 'reverse',
              repeatDelay: 3
            }}
          >
            {element.icon}
          </motion.div>
        ))}

        <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-8">
            {/* 404 Animation */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className="space-y-4"
            >
              <motion.h1 
                className="text-8xl md:text-9xl font-bold bg-gradient-to-r from-violet-600 via-blue-600 to-emerald-600 bg-clip-text text-transparent"
                animate={{ 
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'linear'
                }}
                style={{ backgroundSize: '200% 200%' }}
              >
                404
              </motion.h1>
              <h2 className="text-2xl md:text-3xl font-semibold text-foreground">
                Oops! Page Not Found
              </h2>
            </motion.div>

            {/* Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="max-w-md mx-auto"
            >
              <p className="text-lg text-muted-foreground mb-8">
                The page you're looking for seems to have vanished into the digital void. 
                But don't worry, our AI hasn't achieved consciousness yet!
              </p>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link to="/">
                <Button variant="gradient" size="lg" className="magnetic-button">
                  <Home className="mr-2 h-5 w-5" />
                  Back to Home
                </Button>
              </Link>
              <Button variant="outline" size="lg" onClick={() => window.history.back()}>
                <ArrowLeft className="mr-2 h-5 w-5" />
                Go Back
              </Button>
            </motion.div>

            {/* Helpful Links */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="mt-12"
            >
              <GlassCard className="max-w-lg mx-auto">
                <h3 className="text-xl font-semibold mb-4">Looking for something specific?</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Link to="/services" className="text-primary hover:text-primary/80 transition-colors">
                    <div className="flex items-center space-x-2">
                      <Search className="h-4 w-4" />
                      <span>Our Solutions</span>
                    </div>
                  </Link>
                  <Link to="/about" className="text-primary hover:text-primary/80 transition-colors">
                    <div className="flex items-center space-x-2">
                      <Search className="h-4 w-4" />
                      <span>About Us</span>
                    </div>
                  </Link>
                  <Link to="/contact" className="text-primary hover:text-primary/80 transition-colors">
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4" />
                      <span>Contact Support</span>
                    </div>
                  </Link>
                  <a 
                    href="mailto:contact@sire-k.com" 
                    className="text-primary hover:text-primary/80 transition-colors"
                  >
                    <div className="flex items-center space-x-2">
                      <Mail className="h-4 w-4" />
                      <span>Email Us</span>
                    </div>
                  </a>
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </main>
    </>
  );
}