import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const Footer = () => {
  const navigate = useNavigate();
  const currentYear = new Date()?.getFullYear();

  const footerLinks = {
    product: [
      { label: 'PDF Editor', path: '/file-upload-interface' },
      { label: 'Features', path: '/landing-page' },
      { label: 'Pricing', path: '/pricing-page' }
    ],
    company: [
      { label: 'Privacy Policy', path: '/privacy-policy' },
      { label: 'Contact Us', path: '/contact-page' },
      { label: 'About', path: '/landing-page' }
    ],
    resources: [
      { label: 'Help Center', path: '/contact-page' },
      { label: 'Security', path: '/privacy-policy' },
      { label: 'Status', path: '/landing-page' }
    ]
  };

  const socialLinks = [
    { name: 'Twitter', icon: 'Twitter', url: '#' },
    { name: 'GitHub', icon: 'Github', url: '#' },
    { name: 'LinkedIn', icon: 'Linkedin', url: '#' }
  ];

  const handleNavigation = (path) => {
    navigate(path);
  };

  const handleLogoClick = () => {
    navigate('/landing-page');
  };

  return (
    <footer className="bg-surface border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <button
              onClick={handleLogoClick}
              className="flex items-center space-x-2 text-foreground hover:text-primary transition-smooth focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-lg p-1 mb-4"
              aria-label="OnimixPDF Home"
            >
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="FileText" size={20} color="white" />
              </div>
              <span className="font-semibold text-xl text-foreground">OnimixPDF</span>
            </button>
            <p className="text-muted-foreground leading-relaxed mb-6 max-w-sm">
              Professional PDF editing that respects your privacy. All processing happens locally in your browser - no uploads, no tracking, no compromises.
            </p>
            
            {/* Privacy Badges */}
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-success text-sm">
                <Icon name="Shield" size={16} />
                <span>100% Private Processing</span>
              </div>
              <div className="flex items-center space-x-2 text-accent text-sm">
                <Icon name="WifiOff" size={16} />
                <span>Works Completely Offline</span>
              </div>
              <div className="flex items-center space-x-2 text-warning text-sm">
                <Icon name="EyeOff" size={16} />
                <span>Zero Data Collection</span>
              </div>
            </div>
          </div>

          {/* Links Sections */}
          <div className="lg:col-span-3 grid sm:grid-cols-3 gap-8">
            <div>
              <h3 className="font-semibold text-foreground mb-4">Product</h3>
              <ul className="space-y-3">
                {footerLinks?.product?.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => handleNavigation(link?.path)}
                      className="text-muted-foreground hover:text-foreground transition-smooth text-left"
                    >
                      {link?.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-4">Company</h3>
              <ul className="space-y-3">
                {footerLinks?.company?.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => handleNavigation(link?.path)}
                      className="text-muted-foreground hover:text-foreground transition-smooth text-left"
                    >
                      {link?.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-foreground mb-4">Resources</h3>
              <ul className="space-y-3">
                {footerLinks?.resources?.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => handleNavigation(link?.path)}
                      className="text-muted-foreground hover:text-foreground transition-smooth text-left"
                    >
                      {link?.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="bg-background border border-border rounded-2xl p-8 mb-12">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-xl font-semibold text-foreground mb-4">
              Stay Updated on Privacy-First PDF Tools
            </h3>
            <p className="text-muted-foreground mb-6">
              Get notified about new features and privacy-focused updates. No spam, unsubscribe anytime.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <Button
                variant="default"
                iconName="Mail"
                iconPosition="left"
                className="px-6 py-3"
              >
                Subscribe
              </Button>
            </div>
            <p className="text-xs text-muted-foreground mt-3">
              We respect your privacy. No tracking, no data sharing.
            </p>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-border">
          <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-6 mb-4 md:mb-0">
            <p className="text-muted-foreground text-sm">
              © {currentYear} OnimixPDF. All rights reserved.
            </p>
            <div className="flex items-center space-x-4 text-sm">
              <button
                onClick={() => handleNavigation('/privacy-policy')}
                className="text-muted-foreground hover:text-foreground transition-smooth"
              >
                Privacy
              </button>
              <button
                onClick={() => handleNavigation('/contact-page')}
                className="text-muted-foreground hover:text-foreground transition-smooth"
              >
                Terms
              </button>
              <button
                onClick={() => handleNavigation('/contact-page')}
                className="text-muted-foreground hover:text-foreground transition-smooth"
              >
                Support
              </button>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center space-x-4">
            {socialLinks?.map((social) => (
              <a
                key={social?.name}
                href={social?.url}
                className="w-10 h-10 bg-muted hover:bg-primary rounded-lg flex items-center justify-center text-muted-foreground hover:text-primary-foreground transition-all duration-300 group"
                aria-label={`Follow us on ${social?.name}`}
              >
                <Icon name={social?.icon} size={18} />
              </a>
            ))}
          </div>
        </div>

        {/* Security Notice */}
        <div className="mt-8 pt-8 border-t border-border">
          <div className="bg-success/5 border border-success/20 rounded-xl p-4">
            <div className="flex items-center justify-center space-x-2 text-success text-sm">
              <Icon name="ShieldCheck" size={16} />
              <span className="font-medium">
                Your privacy is protected. All PDF processing happens locally in your browser.
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;