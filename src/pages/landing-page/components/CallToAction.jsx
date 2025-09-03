import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const CallToAction = () => {
  const navigate = useNavigate();

  const handleStartEditing = () => {
    navigate('/file-upload-interface');
  };

  const handleViewPricing = () => {
    navigate('/pricing-page');
  };

  const handleLearnMore = () => {
    navigate('/privacy-policy');
  };

  const quickFeatures = [
    {
      icon: "Upload",
      text: "Drag & drop your PDF"
    },
    {
      icon: "Edit",
      text: "Edit with professional tools"
    },
    {
      icon: "Download",
      text: "Download your edited file"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 via-accent/5 to-success/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-background border border-border rounded-3xl p-8 lg:p-12 shadow-floating">
          <div className="text-center mb-12">
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Icon name="Rocket" size={16} />
              <span>Ready to Get Started?</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
              Start Editing PDFs
              <span className="block text-primary">In Complete Privacy</span>
            </h2>
            
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
              No registration, no uploads, no privacy concerns. Just professional PDF editing that works entirely in your browser with complete data protection.
            </p>

            {/* Quick Process Steps */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-12">
              {quickFeatures?.map((feature, index) => (
                <React.Fragment key={index}>
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                      <Icon name={feature?.icon} size={20} className="text-primary" />
                    </div>
                    <span className="font-medium text-foreground">{feature?.text}</span>
                  </div>
                  {index < quickFeatures?.length - 1 && (
                    <Icon name="ArrowRight" size={20} className="text-muted-foreground hidden sm:block" />
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button
                variant="default"
                size="xl"
                onClick={handleStartEditing}
                iconName="FileText"
                iconPosition="left"
                className="text-lg px-10 py-5 min-h-16"
              >
                Start Editing Now - It's Free
              </Button>
              <Button
                variant="outline"
                size="xl"
                onClick={handleViewPricing}
                iconName="CreditCard"
                iconPosition="left"
                className="text-lg px-10 py-5 min-h-16"
              >
                View Pricing Plans
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Icon name="Check" size={16} className="text-success" />
                <span>No account required</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Check" size={16} className="text-success" />
                <span>100% browser-based</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Check" size={16} className="text-success" />
                <span>Works offline</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Check" size={16} className="text-success" />
                <span>Zero data collection</span>
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-surface border border-border rounded-2xl p-6">
              <div className="flex items-center space-x-3 mb-4">
                <Icon name="Shield" size={24} className="text-success" />
                <h3 className="text-lg font-semibold text-foreground">Privacy Guaranteed</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Your documents never leave your device. All processing happens locally using advanced browser technologies, ensuring complete privacy and security.
              </p>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLearnMore}
                iconName="ExternalLink"
                iconPosition="right"
                className="text-primary hover:text-primary"
              >
                Learn about our privacy policy
              </Button>
            </div>

            <div className="bg-surface border border-border rounded-2xl p-6">
              <div className="flex items-center space-x-3 mb-4">
                <Icon name="Zap" size={24} className="text-primary" />
                <h3 className="text-lg font-semibold text-foreground">Instant Access</h3>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                No downloads, installations, or lengthy setup processes. Start editing your PDFs immediately with our browser-based editor that works on any device.
              </p>
              <div className="flex items-center space-x-4 text-sm">
                <div className="flex items-center space-x-2 text-success">
                  <Icon name="Monitor" size={16} />
                  <span>Desktop</span>
                </div>
                <div className="flex items-center space-x-2 text-success">
                  <Icon name="Tablet" size={16} />
                  <span>Tablet</span>
                </div>
                <div className="flex items-center space-x-2 text-success">
                  <Icon name="Smartphone" size={16} />
                  <span>Mobile</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;