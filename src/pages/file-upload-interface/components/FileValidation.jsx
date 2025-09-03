import React from 'react';
import Icon from '../../../components/AppIcon';

const FileValidation = ({ errors = [], onDismissError }) => {
  if (errors?.length === 0) return null;

  return (
    <div className="space-y-3">
      {errors?.map((error, index) => (
        <div
          key={index}
          className="bg-error/5 border border-error/20 rounded-lg p-4 flex items-start space-x-3"
        >
          <div className="w-5 h-5 bg-error/10 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
            <Icon name="AlertCircle" size={14} className="text-error" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-medium text-error text-sm mb-1">
              {error?.title}
            </h4>
            <p className="text-xs text-error/80 leading-relaxed">
              {error?.message}
            </p>
            {error?.fileName && (
              <p className="text-xs text-muted-foreground mt-1 font-mono">
                File: {error?.fileName}
              </p>
            )}
          </div>
          {onDismissError && (
            <button
              onClick={() => onDismissError(index)}
              className="w-5 h-5 flex items-center justify-center text-error/60 hover:text-error transition-smooth"
              aria-label="Dismiss error"
            >
              <Icon name="X" size={14} />
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default FileValidation;