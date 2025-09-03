import React from 'react';
import Icon from '../../../components/AppIcon';

const PolicySection = ({ section, isActive }) => {
  const renderContent = (content) => {
    if (Array.isArray(content)) {
      return (
        <ul className="space-y-2 ml-4">
          {content?.map((item, index) => (
            <li key={index} className="flex items-start space-x-2">
              <Icon name="ChevronRight" size={16} className="text-primary mt-0.5 flex-shrink-0" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    }
    return <p className="leading-relaxed">{content}</p>;
  };

  return (
    <section
      id={section?.id}
      className={`scroll-mt-24 transition-all duration-300 ${
        isActive ? 'ring-2 ring-primary/20 rounded-lg p-6 bg-primary/5' : 'p-6'
      }`}
    >
      <div className="space-y-6">
        <div className="flex items-start space-x-3">
          <Icon name={section?.icon} size={24} className="text-primary mt-1 flex-shrink-0" />
          <div className="flex-1">
            <h2 className="text-2xl font-semibold text-foreground mb-2">
              {section?.title}
            </h2>
            {section?.subtitle && (
              <p className="text-muted-foreground text-lg mb-4">
                {section?.subtitle}
              </p>
            )}
          </div>
        </div>

        <div className="space-y-4 text-muted-foreground">
          {section?.content?.map((paragraph, index) => (
            <div key={index} className="space-y-2">
              {paragraph?.heading && (
                <h3 className="text-lg font-medium text-foreground mt-6 mb-3">
                  {paragraph?.heading}
                </h3>
              )}
              {renderContent(paragraph?.text || paragraph)}
            </div>
          ))}
        </div>

        {section?.highlight && (
          <div className="bg-success/10 border border-success/20 rounded-lg p-4 mt-6">
            <div className="flex items-start space-x-3">
              <Icon name="Shield" size={20} className="text-success mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-medium text-success mb-2">Privacy Guarantee</h4>
                <p className="text-sm text-muted-foreground">{section?.highlight}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default PolicySection;