import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import HeaderNavigation from '../../components/ui/HeaderNavigation';
import PricingCard from './components/PricingCard';
import FeatureComparisonTable from './components/FeatureComparisonTable';
import TrustSignals from './components/TrustSignals';
import FAQSection from './components/FAQSection';
import PaymentSecurity from './components/PaymentSecurity';
import TestimonialsSection from './components/TestimonialsSection';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const PricingPage = () => {
  const navigate = useNavigate();
  const [billingCycle, setBillingCycle] = useState('monthly');

  const pricingPlans = [
    {
      tier: "Free",
      price: "$0",
      period: "forever",
      description: "Perfect for personal use and basic PDF editing needs",
      features: [
        { text: "Core PDF editing tools", included: true },
        { text: "Text overlay and annotations", included: true },
        { text: "Image insertion and manipulation", included: true },
        { text: "Page management (rotate, delete, reorder)", included: true },
        { text: "Basic export options", included: true },
        { text: "Up to 50MB file size", included: true },
        { text: "Maximum 100 pages per document", included: true },
        { text: "Standard processing speed", included: true },
        { text: "Batch processing", included: false },
        { text: "Premium templates", included: false },
        { text: "Priority support", included: false },
        { text: "Advanced compression", included: false }
      ],
      buttonText: "Start Free",
      buttonVariant: "outline"
    },
    {
      tier: "Pro",
      price: billingCycle === 'monthly' ? "$9.99" : "$99.99",
      period: billingCycle === 'monthly' ? "month" : "year",
      description: "Advanced features for professionals and businesses",
      features: [
        { text: "Everything in Free", included: true },
        { text: "Batch processing capabilities", included: true },
        { text: "Premium templates and stamps", included: true },
        { text: "Advanced compression options", included: true },
        { text: "Enhanced export formats", included: true },
        { text: "Up to 200MB file size", included: true },
        { text: "Unlimited pages per document", included: true },
        { text: "Optimized processing with Web Workers", included: true },
        { text: "Priority customer support", included: true },
        { text: "Advanced OCR capabilities", included: true },
        { text: "Custom watermarks", included: true },
        { text: "API access (coming soon)", included: true }
      ],
      buttonText: billingCycle === 'monthly' ? "Start Pro Monthly" : "Start Pro Yearly",
      buttonVariant: "default",
      isPopular: true
    }
  ];

  const comparisonFeatures = [
    {
      name: "PDF Editing Tools",
      description: "Text overlay, annotations, highlighting",
      free: true,
      pro: true
    },
    {
      name: "Image Insertion",
      description: "PNG, JPG, SVG support with resize and rotate",
      free: true,
      pro: true
    },
    {
      name: "Page Management",
      description: "Rotate, duplicate, delete, and reorder pages",
      free: true,
      pro: true
    },
    {
      name: "File Size Limit",
      description: "Maximum document size supported",
      free: "50MB",
      pro: "200MB"
    },
    {
      name: "Page Limit",
      description: "Maximum pages per document",
      free: "100 pages",
      pro: "Unlimited"
    },
    {
      name: "Batch Processing",
      description: "Process multiple files simultaneously",
      free: false,
      pro: true
    },
    {
      name: "Premium Templates",
      description: "Professional stamps and watermarks",
      free: false,
      pro: true
    },
    {
      name: "Advanced Compression",
      description: "Optimize file size with quality control",
      free: false,
      pro: true
    },
    {
      name: "OCR Capabilities",
      description: "Extract text from scanned documents",
      free: "Basic",
      pro: "Advanced"
    },
    {
      name: "Customer Support",
      description: "Help and assistance when you need it",
      free: "Community",
      pro: "Priority"
    },
    {
      name: "Processing Speed",
      description: "Document processing performance",
      free: "Standard",
      pro: "Optimized"
    },
    {
      name: "Export Formats",
      description: "Available output formats",
      free: "PDF only",
      pro: "PDF + Images"
    }
  ];

  const handleGetStarted = (tier) => {
    if (tier === 'Free') {
      navigate('/file-upload-interface');
    } else {
      // Mock payment processing
      alert('Redirecting to secure payment processing...\n\nDemo Mode: This would normally redirect to Stripe or similar payment processor.');
    }
  };

  const handleBillingCycleChange = (cycle) => {
    setBillingCycle(cycle);
  };

  return (
    <div className="min-h-screen bg-background">
      <HeaderNavigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            Choose the plan that fits your needs. All plans include our privacy-first guarantee 
            with client-side processing and zero data collection.
          </p>
          
          {/* Billing Toggle */}
          <div className="flex items-center justify-center space-x-4 mb-8">
            <span className={`text-sm ${billingCycle === 'monthly' ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
              Monthly
            </span>
            <button
              onClick={() => handleBillingCycleChange(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 ${
                billingCycle === 'yearly' ? 'bg-primary' : 'bg-muted'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  billingCycle === 'yearly' ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
            <span className={`text-sm ${billingCycle === 'yearly' ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
              Yearly
            </span>
            {billingCycle === 'yearly' && (
              <span className="bg-success text-success-foreground px-2 py-1 rounded-full text-xs font-medium">
                Save 17%
              </span>
            )}
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16 max-w-5xl mx-auto">
          {pricingPlans?.map((plan, index) => (
            <PricingCard
              key={index}
              tier={plan?.tier}
              price={plan?.price}
              period={plan?.period}
              description={plan?.description}
              features={plan?.features}
              isPopular={plan?.isPopular}
              buttonText={plan?.buttonText}
              buttonVariant={plan?.buttonVariant}
              onButtonClick={() => handleGetStarted(plan?.tier)}
            />
          ))}
        </div>

        {/* Trust Signals */}
        <div className="mb-16">
          <TrustSignals />
        </div>

        {/* Feature Comparison Table */}
        <div className="mb-16">
          <FeatureComparisonTable features={comparisonFeatures} />
        </div>

        {/* Testimonials and Stats */}
        <div className="mb-16">
          <TestimonialsSection />
        </div>

        {/* Payment Security */}
        <div className="mb-16">
          <PaymentSecurity />
        </div>

        {/* FAQ Section */}
        <div className="mb-16">
          <FAQSection />
        </div>

        {/* CTA Section */}
        <div className="bg-primary/5 border border-primary/20 rounded-2xl p-8 lg:p-12 text-center">
          <div className="max-w-3xl mx-auto">
            <Icon name="Shield" size={48} className="text-primary mx-auto mb-6" />
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Ready to Start Editing PDFs Privately?
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join thousands of professionals who trust OnimixPDF for secure, 
              client-side PDF editing. No uploads, no data collection, no compromises.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="default"
                size="lg"
                onClick={() => navigate('/file-upload-interface')}
                iconName="FileText"
                iconPosition="left"
                className="min-h-[44px]"
              >
                Start Free Now
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => navigate('/contact-page')}
                iconName="MessageCircle"
                iconPosition="left"
                className="min-h-[44px]"
              >
                Contact Sales
              </Button>
            </div>
          </div>
        </div>
      </main>
      {/* Footer */}
      <footer className="bg-surface border-t border-border mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="FileText" size={20} color="white" />
              </div>
              <span className="font-semibold text-xl text-foreground">OnimixPDF</span>
            </div>
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <button 
                onClick={() => navigate('/privacy-policy')}
                className="hover:text-foreground transition-colors"
              >
                Privacy Policy
              </button>
              <button 
                onClick={() => navigate('/contact-page')}
                className="hover:text-foreground transition-colors"
              >
                Contact
              </button>
              <span>© {new Date()?.getFullYear()} OnimixPDF. All rights reserved.</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PricingPage;