import React from 'react';
import Icon from '../../../components/AppIcon';

const PaymentSecurity = () => {
  const paymentMethods = [
    { name: "Visa", icon: "CreditCard" },
    { name: "Mastercard", icon: "CreditCard" },
    { name: "American Express", icon: "CreditCard" },
    { name: "PayPal", icon: "Wallet" },
    { name: "Apple Pay", icon: "Smartphone" },
    { name: "Google Pay", icon: "Smartphone" }
  ];

  const securityFeatures = [
    {
      icon: "Shield",
      text: "256-bit SSL encryption"
    },
    {
      icon: "Lock",
      text: "PCI DSS compliant"
    },
    {
      icon: "CheckCircle",
      text: "Secure payment processing"
    },
    {
      icon: "RefreshCw",
      text: "30-day money-back guarantee"
    }
  ];

  return (
    <div className="bg-card border border-border rounded-2xl p-8">
      <div className="text-center mb-8">
        <h3 className="text-xl font-semibold text-foreground mb-2">Secure Payment Processing</h3>
        <p className="text-muted-foreground">
          Your payment information is protected with industry-standard security
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Payment Methods */}
        <div>
          <h4 className="font-medium text-foreground mb-4">Accepted Payment Methods</h4>
          <div className="grid grid-cols-3 gap-4">
            {paymentMethods?.map((method, index) => (
              <div key={index} className="flex flex-col items-center p-4 border border-border rounded-xl hover:border-primary/20 transition-colors">
                <Icon name={method?.icon} size={24} className="text-muted-foreground mb-2" />
                <span className="text-xs text-muted-foreground text-center">{method?.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Security Features */}
        <div>
          <h4 className="font-medium text-foreground mb-4">Security & Trust</h4>
          <div className="space-y-3">
            {securityFeatures?.map((feature, index) => (
              <div key={index} className="flex items-center space-x-3">
                <Icon name={feature?.icon} size={16} className="text-success" />
                <span className="text-sm text-foreground">{feature?.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-8 pt-6 border-t border-border text-center">
        <p className="text-sm text-muted-foreground">
          All transactions are processed securely. We never store your payment information.
        </p>
      </div>
    </div>
  );
};

export default PaymentSecurity;