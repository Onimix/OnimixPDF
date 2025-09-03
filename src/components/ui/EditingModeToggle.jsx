import React from 'react';
import Button from './Button';


const EditingModeToggle = ({ 
  isMinimalMode = false, 
  onToggle = () => {},
  className = '' 
}) => {
  return (
    <div className={`flex items-center ${className}`}>
      <Button
        variant="ghost"
        size="sm"
        onClick={onToggle}
        iconName={isMinimalMode ? "ChevronDown" : "ChevronUp"}
        iconPosition="right"
        className="text-muted-foreground hover:text-foreground transition-smooth"
        aria-label={isMinimalMode ? "Show full navigation" : "Hide navigation"}
      >
        {isMinimalMode ? "Show Menu" : "Hide Menu"}
      </Button>
    </div>
  );
};

export default EditingModeToggle;