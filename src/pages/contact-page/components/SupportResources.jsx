import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SupportResources = () => {
  const resources = [
    {
      icon: 'BookOpen',
      title: 'Documentation',
      description: 'Comprehensive guides and tutorials for all features',
      link: '#documentation',
      type: 'internal'
    },
    {
      icon: 'Play',
      title: 'Video Tutorials',
      description: 'Step-by-step video guides for common tasks',
      link: '#tutorials',
      type: 'internal'
    },
    {
      icon: 'Tool',
      title: 'Troubleshooting Guide',
      description: 'Solutions for common issues and error messages',
      link: '#troubleshooting',
      type: 'internal'
    },
    {
      icon: 'MessageSquare',
      title: 'Community Forum',
      description: 'Connect with other users and share tips',
      link: '#community',
      type: 'external'
    }
  ];

  const quickTips = [
    {
      icon: 'Zap',
      title: 'Performance Tips',
      tips: [
        'Close other browser tabs when working with large PDFs',
        'Use Chrome or Firefox for best performance',
        'Clear browser cache if experiencing issues'
      ]
    },
    {
      icon: 'Shield',
      title: 'Privacy Best Practices',
      tips: [
        'Your documents never leave your device',
        'Clear autosave drafts regularly for sensitive files',
        'Use private/incognito mode for extra privacy'
      ]
    },
    {
      icon: 'Keyboard',
      title: 'Keyboard Shortcuts',
      tips: [
        'Ctrl/Cmd + Z: Undo last action',
        'Ctrl/Cmd + Y: Redo action',
        'Ctrl/Cmd + S: Save document'
      ]
    }
  ];

  const handleResourceClick = (link, type) => {
    if (type === 'external') {
      // In a real app, this would open external links
      console.log(`Opening external resource: ${link}`);
    } else {
      // In a real app, this would navigate to internal documentation
      console.log(`Navigating to: ${link}`);
    }
  };

  return (
    <div className="space-y-8">
      {/* Support Resources */}
      <div className="bg-card border border-border rounded-2xl p-8">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-foreground mb-2">Support Resources</h2>
          <p className="text-muted-foreground">
            Self-service resources to help you get the most out of OnimixPDF.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {resources?.map((resource, index) => (
            <div key={index} className="border border-border rounded-xl p-6 hover:bg-muted/30 transition-smooth">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon name={resource?.icon} size={20} className="text-accent" />
                </div>
                
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-2">{resource?.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{resource?.description}</p>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleResourceClick(resource?.link, resource?.type)}
                    iconName={resource?.type === 'external' ? 'ExternalLink' : 'ArrowRight'}
                    iconPosition="right"
                    className="text-accent hover:text-accent/80 p-0 h-auto"
                  >
                    {resource?.type === 'external' ? 'Visit Resource' : 'Learn More'}
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Quick Tips */}
      <div className="bg-card border border-border rounded-2xl p-8">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-foreground mb-2">Quick Tips</h2>
          <p className="text-muted-foreground">
            Essential tips to enhance your PDF editing experience.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {quickTips?.map((section, index) => (
            <div key={index} className="border border-border rounded-xl p-6">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name={section?.icon} size={18} className="text-primary" />
                </div>
                <h3 className="font-semibold text-foreground">{section?.title}</h3>
              </div>
              
              <ul className="space-y-2">
                {section?.tips?.map((tip, tipIndex) => (
                  <li key={tipIndex} className="flex items-start space-x-2">
                    <Icon name="Check" size={14} className="text-success mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      {/* Business Information */}
      <div className="bg-card border border-border rounded-2xl p-8">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-foreground mb-2">Business Information</h2>
          <p className="text-muted-foreground">
            Professional contact details and business hours.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="font-semibold text-foreground mb-4">Contact Details</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Icon name="Mail" size={16} className="text-muted-foreground" />
                <span className="text-sm text-muted-foreground">hello@onimixpdf.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Icon name="Globe" size={16} className="text-muted-foreground" />
                <span className="text-sm text-muted-foreground">www.onimixpdf.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Icon name="MapPin" size={16} className="text-muted-foreground" />
                <span className="text-sm text-muted-foreground">Privacy-First PDF Solutions</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-foreground mb-4">Support Hours</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Monday - Friday</span>
                <span className="text-foreground">9:00 AM - 6:00 PM EST</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Saturday</span>
                <span className="text-foreground">10:00 AM - 4:00 PM EST</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Sunday</span>
                <span className="text-foreground">Closed</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-muted/50 border border-border rounded-lg">
          <div className="flex items-start space-x-2">
            <Icon name="Clock" size={16} className="text-muted-foreground mt-0.5" />
            <p className="text-sm text-muted-foreground">
              Response times may be longer during weekends and holidays. For urgent technical issues, please mark your inquiry as "Technical Support" for priority handling.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SupportResources;