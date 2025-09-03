import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustIndicators = () => {
  const indicators = [
    {
      icon: "Shield",
      title: "Client-Side Processing",
      description: "All PDF processing happens in your browser. No files are uploaded to our servers.",
      color: "text-success"
    },
    {
      icon: "Lock",
      title: "Zero Data Collection",
      description: "We don't collect, store, or track any personal information or document content.",
      color: "text-primary"
    },
    {
      icon: "Eye",
      title: "Complete Transparency",
      description: "Open source code available for security audits and verification.",
      color: "text-accent"
    },
    {
      icon: "Globe",
      title: "GDPR & CCPA Compliant",
      description: "Fully compliant with international privacy regulations and standards.",
      color: "text-warning"
    }
  ];

  return (
    <div className="bg-surface border border-border rounded-xl p-6 mb-8">
      <div className="text-center mb-6">
        <h3 className="text-xl font-semibold text-foreground mb-2">
          Privacy-First Commitment
        </h3>
        <p className="text-muted-foreground">
          Your privacy and security are our top priorities
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {indicators?.map((indicator, index) => (
          <div key={index} className="flex items-start space-x-4">
            <div className={`p-2 rounded-lg bg-background border border-border ${indicator?.color}`}>
              <Icon name={indicator?.icon} size={20} />
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-foreground mb-1">
                {indicator?.title}
              </h4>
              <p className="text-sm text-muted-foreground">
                {indicator?.description}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-6 border-t border-border text-center">
        <div className="flex items-center justify-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Calendar" size={16} />
          <span>Last security audit: December 2024</span>
        </div>
      </div>
    </div>
  );
};

export default TrustIndicators;