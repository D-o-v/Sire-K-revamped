import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { body, validationResult } from 'express-validator';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import 'express-async-errors';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Security middleware
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      imgSrc: ["'self'", "data:", "https:", "blob:"],
      scriptSrc: ["'self'"],
      connectSrc: ["'self'", "https:"],
    },
  },
}));

// CORS configuration
const corsOptions = {
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://sire-k.com', 'https://www.sire-k.com']
    : ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true,
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type', 'Authorization'],
};

app.use(cors(corsOptions));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Rate limiting
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit each IP to 5 requests per windowMs
  message: {
    error: 'Too many contact form submissions, please try again later.',
    retryAfter: '15 minutes'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Newsletter signup limiter
const newsletterLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 3, // Limit each IP to 3 newsletter signups per hour
  message: {
    error: 'Too many newsletter signups, please try again later.',
    retryAfter: '1 hour'
  }
});

// Email transporter configuration (Brevo/Sendinblue)
const createTransporter = () => {
  if (!process.env.BREVO_SMTP_USER || !process.env.BREVO_SMTP_PASS) {
    console.warn('BREVO credentials not found, using test transporter');
    return nodemailer.createTestAccount().then(account => {
      return nodemailer.createTransporter({
        host: 'smtp.ethereal.email',
        port: 587,
        secure: false,
        auth: {
          user: account.user,
          pass: account.pass,
        },
      });
    });
  }

  return Promise.resolve(nodemailer.createTransporter({
    host: 'smtp-relay.brevo.com',
    port: 587,
    secure: false,
    auth: {
      user: process.env.BREVO_SMTP_USER,
      pass: process.env.BREVO_SMTP_PASS,
    },
  }));
};

// Validation middleware
const contactValidation = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Name must be between 2 and 100 characters')
    .matches(/^[a-zA-Z\s.-]+$/)
    .withMessage('Name can only contain letters, spaces, dots, and hyphens'),
  
  body('email')
    .trim()
    .isEmail()
    .normalizeEmail()
    .withMessage('Please enter a valid email address'),
  
  body('company')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Company name must be less than 100 characters'),
  
  body('message')
    .trim()
    .isLength({ min: 10, max: 2000 })
    .withMessage('Message must be between 10 and 2000 characters'),
];

const newsletterValidation = [
  body('email')
    .trim()
    .isEmail()
    .normalizeEmail()
    .withMessage('Please enter a valid email address'),
];

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// Contact form endpoint
app.post('/api/send-email', contactLimiter, contactValidation, async (req, res) => {
  try {
    // Check validation results
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Validation failed',
        details: errors.array()
      });
    }

    const { name, email, company, message } = req.body;
    const transporter = await createTransporter();

    // Email to company
    const companyEmailOptions = {
      from: `"${name}" <${process.env.FROM_EMAIL || 'noreply@sire-k.com'}>`,
      replyTo: email,
      to: process.env.CONTACT_EMAIL || 'contact@sire-k.com',
      subject: `New Contact Form Submission ${company ? `from ${company}` : ''}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #3b82f6;">New Contact Form Submission</h2>
          
          <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin: 0 0 15px 0;">Contact Details</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            ${company ? `<p><strong>Company:</strong> ${company}</p>` : ''}
            <p><strong>Submitted:</strong> ${new Date().toLocaleString()}</p>
          </div>

          <div style="background: #ffffff; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
            <h3 style="margin: 0 0 15px 0;">Message</h3>
            <p style="line-height: 1.6; white-space: pre-wrap;">${message}</p>
          </div>

          <div style="margin-top: 20px; padding: 15px; background: #fee2e2; border-radius: 8px;">
            <p style="margin: 0; font-size: 14px; color: #dc2626;">
              <strong>Response Required:</strong> Please respond within 4 hours during business hours.
            </p>
          </div>
        </div>
      `,
    };

    // Auto-reply to user
    const userEmailOptions = {
      from: `"Sire-K Consulting" <${process.env.FROM_EMAIL || 'noreply@sire-k.com'}>`,
      to: email,
      subject: 'Thank you for contacting Sire-K Consulting',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #8b5cf6, #3b82f6); padding: 30px; border-radius: 12px 12px 0 0;">
            <h1 style="color: white; margin: 0; font-size: 24px;">Thank you, ${name}!</h1>
          </div>
          
          <div style="background: white; padding: 30px; border-radius: 0 0 12px 12px; border: 1px solid #e2e8f0;">
            <p style="font-size: 16px; line-height: 1.6; margin: 0 0 20px 0;">
              We've received your message and will get back to you within <strong>4 hours</strong> during business hours.
            </p>
            
            <div style="background: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="margin: 0 0 10px 0; color: #374151;">Your Message:</h3>
              <p style="margin: 0; color: #6b7280; font-style: italic;">"${message.substring(0, 150)}${message.length > 150 ? '...' : ''}"</p>
            </div>

            <div style="border-top: 1px solid #e5e7eb; padding-top: 20px; margin-top: 20px;">
              <p style="margin: 0 0 10px 0; font-weight: bold;">Business Hours:</p>
              <ul style="margin: 0; padding-left: 20px; color: #6b7280;">
                <li>Monday - Friday: 9:00 AM - 6:00 PM WAT</li>
                <li>Saturday: 10:00 AM - 4:00 PM WAT</li>
                <li>Sunday: Emergency support only</li>
              </ul>
            </div>

            <div style="text-align: center; margin-top: 30px;">
              <p style="margin: 0; color: #6b7280; font-size: 14px;">
                Best regards,<br>
                <strong>The Sire-K Team</strong><br>
                <a href="https://sire-k.com" style="color: #3b82f6;">sire-k.com</a>
              </p>
            </div>
          </div>
        </div>
      `,
    };

    // Send emails
    await Promise.all([
      transporter.sendMail(companyEmailOptions),
      transporter.sendMail(userEmailOptions)
    ]);

    console.log(`Contact form submission from ${name} (${email}) processed successfully`);

    res.json({
      success: true,
      message: 'Thank you for your message. We\'ll get back to you within 4 hours.'
    });

  } catch (error) {
    console.error('Contact form error:', error);
    res.status(500).json({
      error: 'Failed to send message. Please try again later.',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Newsletter signup endpoint
app.post('/api/newsletter', newsletterLimiter, newsletterValidation, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        error: 'Please enter a valid email address',
        details: errors.array()
      });
    }

    const { email } = req.body;

    // Here you would typically integrate with your email marketing service
    // For now, we'll just send a confirmation email
    const transporter = await createTransporter();

    const confirmationEmail = {
      from: `"Sire-K Consulting" <${process.env.FROM_EMAIL || 'noreply@sire-k.com'}>`,
      to: email,
      subject: 'Welcome to Sire-K Updates',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #8b5cf6, #3b82f6); padding: 30px; border-radius: 12px 12px 0 0; text-align: center;">
            <h1 style="color: white; margin: 0;">Welcome to Sire-K Updates! 📧</h1>
          </div>
          
          <div style="background: white; padding: 30px; border-radius: 0 0 12px 12px; border: 1px solid #e2e8f0;">
            <p style="font-size: 16px; line-height: 1.6;">
              Thank you for subscribing to our newsletter! You'll receive:
            </p>
            
            <ul style="line-height: 1.8; color: #374151;">
              <li>🔒 Latest security insights and threat intelligence</li>
              <li>🤖 AI-powered booking optimization tips</li>
              <li>📊 Industry reports and case studies</li>
              <li>🚀 Product updates and new features</li>
            </ul>

            <div style="text-align: center; margin: 30px 0;">
              <a href="https://sire-k.com" style="background: linear-gradient(135deg, #8b5cf6, #3b82f6); color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; display: inline-block;">
                Visit Our Website
              </a>
            </div>

            <p style="font-size: 12px; color: #6b7280; text-align: center; margin-top: 30px;">
              You can unsubscribe at any time by clicking the link in our emails.
            </p>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(confirmationEmail);

    console.log(`Newsletter signup from ${email} processed successfully`);

    res.json({
      success: true,
      message: 'Thank you for subscribing! Check your email for confirmation.'
    });

  } catch (error) {
    console.error('Newsletter signup error:', error);
    res.status(500).json({
      error: 'Failed to process subscription. Please try again later.',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Unhandled error:', error);
  res.status(500).json({
    error: 'Internal server error',
    details: process.env.NODE_ENV === 'development' ? error.message : undefined
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Endpoint not found',
    availableEndpoints: [
      'GET /health',
      'POST /api/send-email',
      'POST /api/newsletter'
    ]
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Sire-K API Server running on port ${PORT}`);
  console.log(`📧 Email service: ${process.env.BREVO_SMTP_USER ? 'Brevo' : 'Test mode'}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
});