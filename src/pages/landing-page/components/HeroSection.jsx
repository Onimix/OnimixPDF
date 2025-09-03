import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const HeroSection = () => {
  const navigate = useNavigate();

  const handleStartEditing = () => {
    navigate('/file-upload-interface');
  };

  const handleViewPricing = () => {
    navigate('/pricing-page');
  };

  return (
    <section className="relative bg-gradient-to-br from-background via-surface to-muted min-h-screen flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Hero Content */}
          <div className="space-y-8">
            {/* Trust Badges */}
            <div className="flex flex-wrap gap-3">
              <div className="inline-flex items-center space-x-2 bg-success/10 text-success px-3 py-1 rounded-full text-sm font-medium">
                <Icon name="Shield" size={16} />
                <span>100% Private</span>
              </div>
              <div className="inline-flex items-center space-x-2 bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-medium">
                <Icon name="Wifi" size={16} />
                <span>Works Offline</span>
              </div>
              <div className="inline-flex items-center space-x-2 bg-warning/10 text-warning px-3 py-1 rounded-full text-sm font-medium">
                <Icon name="Upload" size={16} />
                <span>No Upload Required</span>
              </div>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Edit PDFs
                <span className="block text-primary">Privately</span>
                <span className="block text-muted-foreground text-3xl sm:text-4xl lg:text-5xl">
                  In Your Browser
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
                Professional PDF editing without compromising your privacy. All processing happens locally in your browser - no uploads, no servers, no data collection.
              </p>
            </div>

            {/* Key Features List */}
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name="Type" size={16} className="text-primary" />
                </div>
                <span className="text-foreground font-medium">Add & Edit Text</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-accent/10 rounded-lg flex items-center justify-center">
                  <Icon name="Highlighter" size={16} className="text-accent" />
                </div>
                <span className="text-foreground font-medium">Annotations</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-success/10 rounded-lg flex items-center justify-center">
                  <Icon name="PenTool" size={16} className="text-success" />
                </div>
                <span className="text-foreground font-medium">Digital Signatures</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-warning/10 rounded-lg flex items-center justify-center">
                  <Icon name="Merge" size={16} className="text-warning" />
                </div>
                <span className="text-foreground font-medium">Merge & Split</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="default"
                size="lg"
                onClick={handleStartEditing}
                iconName="FileText"
                iconPosition="left"
                className="text-lg px-8 py-4 min-h-14"
              >
                Start Editing Now
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={handleViewPricing}
                iconName="CreditCard"
                iconPosition="left"
                className="text-lg px-8 py-4 min-h-14"
              >
                View Pricing
              </Button>
            </div>

            {/* Privacy Guarantee */}
            <div className="bg-surface border border-border rounded-2xl p-6">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-success/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Icon name="Lock" size={20} className="text-success" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">Privacy Guarantee</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    Your documents never leave your device. All PDF processing happens locally using advanced browser technologies. No accounts, no tracking, no data collection.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative">
            <div className="relative bg-background border border-border rounded-2xl shadow-floating overflow-hidden">
              <div className="bg-surface border-b border-border px-4 py-3 flex items-center space-x-3">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-error rounded-full"></div>
                  <div className="w-3 h-3 bg-warning rounded-full"></div>
                  <div className="w-3 h-3 bg-success rounded-full"></div>
                </div>
                <div className="flex-1 bg-muted rounded-lg px-3 py-1 text-sm text-muted-foreground">
                  OnimixPDF Editor
                </div>
              </div>
              <div className="p-6">
                <Image
                  src="https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=600&h=400&fit=crop&crop=center"
                  alt="PDF Editor Interface Preview"
                  className="w-full h-64 object-cover rounded-lg"
                />
                <div className="mt-4 space-y-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                      <Icon name="FileText" size={16} color="white" />
                    </div>
                    <div className="flex-1 bg-muted rounded-lg h-4"></div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                      <Icon name="Type" size={16} color="white" />
                    </div>
                    <div className="flex-1 bg-muted rounded-lg h-4"></div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-primary text-primary-foreground px-4 py-2 rounded-xl shadow-floating">
              <div className="flex items-center space-x-2">
                <Icon name="Zap" size={16} />
                <span className="text-sm font-medium">Fast & Secure</span>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-success text-success-foreground px-4 py-2 rounded-xl shadow-floating">
              <div className="flex items-center space-x-2">
                <Icon name="ShieldCheck" size={16} />
                <span className="text-sm font-medium">Privacy First</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;