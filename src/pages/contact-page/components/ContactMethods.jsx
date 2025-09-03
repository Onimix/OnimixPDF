import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ContactMethods = () => {
  const contactMethods = [
    {
      icon: 'Mail',
      title: 'General Support',
      description: 'For general questions and assistance',
      contact: 'support@onimixpdf.com',
      responseTime: 'Within 24 hours'
    },
    {
      icon: 'Shield',
      title: 'Privacy & Security',
      description: 'For privacy concerns and security issues',
      contact: 'privacy@onimixpdf.com',
      responseTime: 'Within 12 hours'
    },
    {
      icon: 'Zap',
      title: 'Technical Issues',
      description: 'For bugs, errors, and technical problems',
      contact: 'tech@onimixpdf.com',
      responseTime: 'Within 6 hours'
    },
    {
      icon: 'Briefcase',
      title: 'Business Inquiries',
      description: 'For partnerships and business opportunities',
      contact: 'business@onimixpdf.com',
      responseTime: 'Within 48 hours'
    }
  ];

  const handleEmailClick = (email) => {
    window.location.href = `mailto:${email}`;
  };

  return (
    <div className="bg-card border border-border rounded-2xl p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-foreground mb-2">Alternative Contact Methods</h2>
        <p className="text-muted-foreground">
          Choose the most appropriate contact method for your inquiry type.
        </p>
      </div>
      <div className="space-y-6">
        {contactMethods?.map((method, index) => (
          <div key={index} className="border border-border rounded-xl p-6 hover:bg-muted/30 transition-smooth">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Icon name={method?.icon} size={20} className="text-primary" />
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-foreground mb-1">{method?.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{method?.description}</p>
                
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleEmailClick(method?.contact)}
                      iconName="ExternalLink"
                      iconPosition="right"
                      className="text-primary hover:text-primary/80 p-0 h-auto font-mono text-sm"
                    >
                      {method?.contact}
                    </Button>
                  </div>
                  
                  <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                    <Icon name="Clock" size={12} />
                    <span>{method?.responseTime}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-8 p-6 bg-accent/5 border border-accent/20 rounded-xl">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={20} className="text-accent mt-0.5" />
          <div>
            <h4 className="font-medium text-foreground mb-2">Communication Guidelines</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• All communications are encrypted and secure</li>
              <li>• We never ask for passwords or sensitive document content via email</li>
              <li>• Include your browser version and OS for technical issues</li>
              <li>• Response times may vary during weekends and holidays</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactMethods;