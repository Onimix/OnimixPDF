import React from 'react';
import Icon from '../../../components/AppIcon';

const PrivacyAssurance = () => {
  const privacyFeatures = [
    {
      icon: 'Shield',
      title: 'Complete Privacy',
      description: 'Your files never leave your device. All processing happens locally in your browser.'
    },
    {
      icon: 'Lock',
      title: 'No Server Upload',
      description: 'Zero data transmission to external servers. Your documents remain 100% private.'
    },
    {
      icon: 'Zap',
      title: 'Instant Processing',
      description: 'Lightning-fast editing with client-side processing. No waiting for uploads or downloads.'
    },
    {
      icon: 'Eye',
      title: 'No Tracking',
      description: 'We don\'t collect, store, or analyze your documents. Complete anonymity guaranteed.'
    }
  ];

  return (
    <div className="bg-surface border border-border rounded-2xl p-6 sm:p-8">
      <div className="text-center mb-6">
        <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="ShieldCheck" size={24} className="text-success" />
        </div>
        <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2">
          Your Privacy is Protected
        </h3>
        <p className="text-muted-foreground text-sm sm:text-base">
          OnimixPDF processes everything locally in your browser
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {privacyFeatures?.map((feature, index) => (
          <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted/50 transition-smooth">
            <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
              <Icon name={feature?.icon} size={16} className="text-primary" />
            </div>
            <div>
              <h4 className="font-medium text-foreground text-sm mb-1">
                {feature?.title}
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {feature?.description}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border">
        <div className="flex items-center justify-center space-x-2 text-xs text-muted-foreground">
          <Icon name="Info" size={14} />
          <span>Learn more about our privacy practices in our</span>
          <button className="text-primary hover:text-primary/80 underline transition-smooth">
            Privacy Policy
          </button>
        </div>
      </div>
    </div>
  );
};

export default PrivacyAssurance;