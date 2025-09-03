import React from 'react';
import Icon from '../../../components/AppIcon';

const FeatureComparisonTable = ({ features }) => {
  return (
    <div className="bg-card border border-border rounded-2xl overflow-hidden">
      <div className="px-6 py-4 bg-surface border-b border-border">
        <h3 className="text-xl font-semibold text-foreground">Feature Comparison</h3>
        <p className="text-muted-foreground text-sm mt-1">
          Compare what's included in each plan
        </p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-4 px-6 font-medium text-foreground">Features</th>
              <th className="text-center py-4 px-6 font-medium text-foreground min-w-[120px]">Free</th>
              <th className="text-center py-4 px-6 font-medium text-foreground min-w-[120px]">Pro</th>
            </tr>
          </thead>
          <tbody>
            {features?.map((feature, index) => (
              <tr key={index} className="border-b border-border last:border-b-0 hover:bg-surface/50 transition-colors">
                <td className="py-4 px-6">
                  <div>
                    <div className="font-medium text-foreground">{feature?.name}</div>
                    {feature?.description && (
                      <div className="text-sm text-muted-foreground mt-1">{feature?.description}</div>
                    )}
                  </div>
                </td>
                <td className="py-4 px-6 text-center">
                  {feature?.free === true ? (
                    <Icon name="Check" size={20} className="text-success mx-auto" />
                  ) : feature?.free === false ? (
                    <Icon name="X" size={20} className="text-muted-foreground mx-auto" />
                  ) : (
                    <span className="text-sm text-muted-foreground">{feature?.free}</span>
                  )}
                </td>
                <td className="py-4 px-6 text-center">
                  {feature?.pro === true ? (
                    <Icon name="Check" size={20} className="text-success mx-auto" />
                  ) : feature?.pro === false ? (
                    <Icon name="X" size={20} className="text-muted-foreground mx-auto" />
                  ) : (
                    <span className="text-sm text-foreground font-medium">{feature?.pro}</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FeatureComparisonTable;