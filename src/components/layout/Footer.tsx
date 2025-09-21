import { Link } from 'react-router-dom';
import { Mail, Clock, MapPin, Shield, Zap, Users } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useLocation } from '@/hooks/useLocation';

const footerLinks = {
  Solutions: [
    { name: 'VeSS Security', href: '/services#vess' },
    { name: 'Verev AI Bookings', href: '/services#verev' },
    { name: 'Enterprise Support', href: '/contact' },
  ],
  Company: [
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
    { name: 'Privacy', href: '/privacy' },
  ],
};

export function Footer() {
  const location = useLocation();
  
  return (
    <footer className="relative border-t border-white/10 bg-background/50">
      <div className="absolute inset-0 bg-gradient-to-br from-violet-600/5 via-blue-600/5 to-emerald-600/5" />
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-6">
          {/* Brand Section */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-3">
              <div className="w-8 h-8 bg-gradient-to-br from-violet-600 to-blue-600 rounded-lg flex items-center justify-center">
                <Shield className="h-4 w-4 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-violet-600 to-blue-600 bg-clip-text text-transparent">
                Sire-K
              </span>
            </Link>
            <p className="text-sm text-muted-foreground mb-4 max-w-md">
              Monitoring and securing telecommunications infrastructure with AI-powered voice security and intelligent booking systems.
            </p>
            <div className="flex items-center space-x-4 text-xs text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Clock className="h-3 w-3" />
                <span>24/7 Monitoring</span>
              </div>
              <div className="flex items-center space-x-1">
                <Mail className="h-3 w-3" />
                <span>contact@sire-k.com</span>
              </div>
              <div className="flex items-center space-x-1">
                <MapPin className="h-3 w-3" />
                <span>{location.city}, {location.country === 'Canada' ? 'CA' : 'NG'}</span>
              </div>
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold mb-3">{title}</h3>
              <ul className="space-y-1">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Trust Badges & Copyright */}
        <div className="border-t border-white/10 pt-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <Badge variant="glass" className="text-xs"><Shield className="h-3 w-3 mr-1" />SOC 2 Ready</Badge>
              <Badge variant="glass" className="text-xs"><Zap className="h-3 w-3 mr-1" />99.9% Uptime</Badge>
              <Badge variant="glass" className="text-xs"><Users className="h-3 w-3 mr-1" />Enterprise</Badge>
            </div>
            <div className="text-center md:text-right">
              <p className="text-xs text-muted-foreground">
                © {new Date().getFullYear()} Sire-K Consulting. Securing telecommunications infrastructure.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}