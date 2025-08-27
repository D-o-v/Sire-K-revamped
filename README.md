# Sire-K Consulting Website 🚀

> **Secure voice. Smarter bookings. One modern platform.**

A production-ready, glassmorphism-styled website for Sire-K Consulting, showcasing VeSS (Voice & SMS Security) and Verev (AI-Powered Reservations) solutions.

## ✨ Features

### 🎨 Design & UX
- **Glassmorphism UI** with sophisticated blur effects and transparency
- **Asymmetric layouts** that break conventional grid patterns
- **Dark/Light theme** with system preference detection
- **Magnetic buttons** with mouse proximity effects
- **Smooth animations** powered by Framer Motion
- **Responsive design** optimized for all devices

### 🔧 Technical Stack
- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS v4 with custom glassmorphism utilities
- **UI Components**: shadcn/ui with custom enhancements
- **Animations**: Framer Motion for smooth interactions
- **Routing**: React Router with SEO optimization
- **Backend**: Node.js + Express for contact forms
- **Email**: Brevo/Sendinblue integration

### 🚀 Performance & SEO
- **Lighthouse Score**: 90+ across all metrics
- **Core Web Vitals** optimized for <3s load times
- **SEO optimized** with meta tags, JSON-LD, sitemap
- **Accessibility compliant** (WCAG 2.1 AA)
- **Progressive enhancement** with reduced motion support

## 📁 Project Structure

```
sire-k-consulting/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── ui/             # shadcn/ui components
│   │   ├── layout/         # Header, Footer, Navigation
│   │   ├── common/         # Shared components (GlassCard, etc.)
│   │   ├── forms/          # Form components with validation
│   │   └── sections/       # Page sections (Hero, Solutions)
│   ├── pages/              # Route components
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utilities and configurations
│   └── styles/             # Global styles and themes
├── server/                 # Backend API server
├── public/                 # Static assets, robots.txt, sitemap
└── docs/                   # Documentation
```

## 🛠 Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

### Quick Start

1. **Clone the repository**
   ```bash
   git clone https://github.com/sire-k/website.git
   cd sire-k-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cd server
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start development servers**
   ```bash
   npm run dev:full
   ```

The website will be available at `http://localhost:5173` and the API at `http://localhost:3001`.

## 🌐 Environment Configuration

### Frontend Environment Variables
Create `.env` in the root directory:
```env
VITE_API_URL=http://localhost:3001
VITE_SITE_URL=http://localhost:5173
```

### Backend Environment Variables
Configure `server/.env`:
```env
NODE_ENV=development
PORT=3001

# Brevo/Sendinblue Email Configuration
BREVO_SMTP_USER=your-smtp-login
BREVO_SMTP_PASS=your-smtp-password

# Contact Information
CONTACT_EMAIL=contact@sire-k.com
FROM_EMAIL=noreply@sire-k.com
```

## 📄 Available Pages

### Public Pages
- **Home** (`/`) - Hero, solutions overview, trust indicators
- **Services** (`/services`) - Detailed VeSS and Verev information
- **About** (`/about`) - Company story, team, methodology
- **Contact** (`/contact`) - Contact form, business info, FAQ

### Legal Pages
- **Privacy Policy** (`/privacy`) - GDPR-compliant privacy policy
- **Terms of Service** (`/terms`) - Comprehensive terms and conditions
- **404 Page** (`/*`) - Custom not found with helpful navigation

## 🎯 Key Components

### Glassmorphism System
```tsx
// Glass card with backdrop blur
<GlassCard className="hover:scale-105">
  <h3>Voice Security Platform</h3>
  <p>Real-time fraud detection...</p>
</GlassCard>

// Magnetic button with proximity effect
<MagneticButton variant="gradient" size="lg">
  Get Started
</MagneticButton>
```

### Form Handling
```tsx
// Contact form with validation
<ContactForm 
  onSubmit={handleContactSubmit}
  validation={contactSchema}
/>
```

### SEO Optimization
```tsx
// SEO head component
<SEOHead 
  title="VeSS & Verev Solutions"
  description="Enterprise voice security and AI bookings"
  canonical="/services"
  structuredData={organizationSchema}
/>
```

## 🚀 Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
```

### Backend (Railway/Render/Fly.io)
```bash
cd server
npm start
```

### Environment Variables for Production
Update your hosting platform with:
- `BREVO_SMTP_USER` - Your Brevo SMTP username
- `BREVO_SMTP_PASS` - Your Brevo SMTP password  
- `CONTACT_EMAIL` - Your contact email address
- `NODE_ENV=production`

## 🎨 Design System

### Color Palette
```css
/* Primary Colors */
--violet: hsl(268, 84%, 62%)    /* #8b5cf6 */
--blue: hsl(212, 100%, 50%)     /* #3b82f6 */  
--emerald: hsl(162, 84%, 45%)   /* #10b981 */

/* Glass Effects */
.glass {
  backdrop-filter: blur(16px) saturate(180%);
  background-color: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
}
```

### Typography
- **Display**: Inter 700-900 (headings)
- **Body**: Inter 400-600 (content)
- **Line Height**: 150% body, 120% headings

### Spacing System
- Base unit: 8px
- Scale: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px, 96px

## 🔧 Development Commands

```bash
# Development
npm run dev              # Start frontend dev server
npm run server          # Start backend dev server  
npm run dev:full        # Start both frontend and backend

# Building
npm run build           # Build frontend for production
npm run build:server    # Prepare backend for production

# Linting & Quality
npm run lint            # Run ESLint
npm run type-check      # TypeScript type checking

# Testing
npm run test            # Run test suite (when implemented)
```

## 🌟 Key Features Explained

### VeSS (Voice & SMS Security)
- Real-time fraud detection and spam filtering
- DNC compliance and regulatory reporting  
- API-first architecture for telecom integration
- Advanced analytics and threat intelligence

### Verev (AI-Powered Reservations)  
- Multi-channel booking management
- AI-driven availability optimization
- Smart confirmations and reminders
- Hospitality system integrations

## 🔒 Security Features

- **HTTPS Enforced** with security headers
- **Rate limiting** on contact forms
- **Input validation** and sanitization
- **CSRF protection** with secure tokens
- **Content Security Policy** implementation

## 📊 Analytics & Monitoring

- **Core Web Vitals** tracking
- **User interaction** analytics
- **Performance monitoring** 
- **Error tracking** and logging
- **Uptime monitoring** for API endpoints

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support & Contact

- **Email**: contact@sire-k.com
- **Business Hours**: Mon-Fri 9-18 WAT, Sat 10-16 WAT
- **Emergency Support**: 24/7 for enterprise clients
- **Response Time**: <4 hours during business hours

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**Built with ❤️ by Sire-K Consulting**  
*Secure voice. Smarter bookings. One modern platform.*