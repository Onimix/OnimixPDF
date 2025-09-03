import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const PricingCard = ({ 
  tier, 
  price, 
  period, 
  description, 
  features, 
  isPopular = false, 
  buttonText, 
  buttonVariant = 'default',
  onButtonClick 
}) => {
  return (
    <div className={`relative bg-card border border-border rounded-2xl p-8 transition-all duration-300 hover:shadow-floating ${
      isPopular ? 'ring-2 ring-primary shadow-floating' : 'hover:border-primary/20'
    }`}>
      {isPopular && (
        <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
          <div className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-medium">
            Most Popular
          </div>
        </div>
      )}
      <div className="text-center mb-8">
        <h3 className="text-2xl font-semibold text-foreground mb-2">{tier}</h3>
        <div className="mb-4">
          <span className="text-4xl font-bold text-foreground">{price}</span>
          {period && <span className="text-muted-foreground ml-2">/{period}</span>}
        </div>
        <p className="text-muted-foreground">{description}</p>
      </div>
      <div className="space-y-4 mb-8">
        {features?.map((feature, index) => (
          <div key={index} className="flex items-start space-x-3">
            <Icon 
              name={feature?.included ? "Check" : "X"} 
              size={16} 
              className={feature?.included ? "text-success mt-0.5" : "text-muted-foreground mt-0.5"} 
            />
            <span className={`text-sm ${feature?.included ? 'text-foreground' : 'text-muted-foreground'}`}>
              {feature?.text}
            </span>
          </div>
        ))}
      </div>
      <Button
        variant={buttonVariant}
        fullWidth
        onClick={onButtonClick}
        className="min-h-[44px]"
      >
        {buttonText}
      </Button>
    </div>
  );
};

export default PricingCard;