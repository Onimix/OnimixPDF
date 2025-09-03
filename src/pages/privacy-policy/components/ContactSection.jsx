import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';


const ContactSection = () => {
  const navigate = useNavigate();

  const contactMethods = [
    {
      icon: "Mail",
      title: "Email Support",
      description: "privacy@onimixpdf.com",
      action: "mailto:privacy@onimixpdf.com",
      type: "email"
    },
    {
      icon: "MessageCircle",
      title: "Contact Form",
      description: "Send us a detailed message",
      action: () => navigate('/contact-page'),
      type: "internal"
    },
    {
      icon: "Phone",
      title: "Phone Support",
      description: "+1 (555) 123-4567",
      action: "tel:+15551234567",
      type: "phone"
    }
  ];

  const handleContactClick = (method) => {
    if (typeof method?.action === 'function') {
      method?.action();
    } else {
      window.location.href = method?.action;
    }
  };

  return (
    <div className="bg-primary/5 border border-primary/20 rounded-xl p-8 mt-12">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <Icon name="HelpCircle" size={24} className="text-primary" />
          <h3 className="text-2xl font-semibold text-foreground">
            Privacy Questions?
          </h3>
        </div>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          Have questions about our privacy practices? Our privacy team is here to help. 
          We typically respond to privacy inquiries within 24 hours.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {contactMethods?.map((method, index) => (
          <button
            key={index}
            onClick={() => handleContactClick(method)}
            className="bg-background border border-border rounded-lg p-6 hover:shadow-floating transition-all duration-300 hover:border-primary/30 text-left group"
          >
            <div className="flex items-start space-x-4">
              <div className="p-2 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-smooth">
                <Icon name={method?.icon} size={20} />
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-foreground mb-1 group-hover:text-primary transition-smooth">
                  {method?.title}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {method?.description}
                </p>
              </div>
              <Icon name="ExternalLink" size={16} className="text-muted-foreground group-hover:text-primary transition-smooth" />
            </div>
          </button>
        ))}
      </div>
      <div className="text-center">
        <div className="inline-flex items-center space-x-2 text-sm text-muted-foreground bg-background px-4 py-2 rounded-lg border border-border">
          <Icon name="Clock" size={16} />
          <span>Response time: Within 24 hours</span>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;