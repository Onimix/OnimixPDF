import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustSignals = () => {
  const trustFeatures = [
    {
      icon: "Shield",
      title: "100% Privacy Guaranteed",
      description: "All processing happens in your browser. No uploads, no data collection."
    },
    {
      icon: "Lock",
      title: "Secure Processing",
      description: "Client-side encryption and processing ensures your documents stay private."
    },
    {
      icon: "Zap",
      title: "No Subscription Lock-in",
      description: "Cancel anytime. Your documents remain accessible offline."
    },
    {
      icon: "Award",
      title: "Industry Standard Security",
      description: "Built with enterprise-grade security practices and protocols."
    }
  ];

  return (
    <div className="bg-surface border border-border rounded-2xl p-8">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-semibold text-foreground mb-2">Why Choose OnimixPDF?</h3>
        <p className="text-muted-foreground">
          Privacy-first PDF editing with professional-grade features
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {trustFeatures?.map((feature, index) => (
          <div key={index} className="flex items-start space-x-4">
            <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center">
              <Icon name={feature?.icon} size={20} className="text-primary" />
            </div>
            <div>
              <h4 className="font-medium text-foreground mb-1">{feature?.title}</h4>
              <p className="text-sm text-muted-foreground">{feature?.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrustSignals;