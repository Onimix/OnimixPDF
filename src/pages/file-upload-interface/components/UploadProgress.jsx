import React from 'react';
import Icon from '../../../components/AppIcon';

const UploadProgress = ({ files = [], onCancel }) => {
  if (files?.length === 0) return null;

  const getStatusIcon = (status) => {
    switch (status) {
      case 'processing':
        return 'Loader2';
      case 'completed':
        return 'CheckCircle';
      case 'error':
        return 'XCircle';
      default:
        return 'Clock';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'processing':
        return 'text-warning';
      case 'completed':
        return 'text-success';
      case 'error':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i))?.toFixed(2)) + ' ' + sizes?.[i];
  };

  return (
    <div className="bg-surface border border-border rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-foreground">Processing Files</h3>
        {onCancel && (
          <button
            onClick={onCancel}
            className="text-muted-foreground hover:text-foreground transition-smooth"
            aria-label="Cancel all uploads"
          >
            <Icon name="X" size={20} />
          </button>
        )}
      </div>
      <div className="space-y-4">
        {files?.map((file, index) => (
          <div key={index} className="flex items-center space-x-4 p-3 bg-background rounded-lg border border-border">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
              file?.status === 'completed' ? 'bg-success/10' :
              file?.status === 'error'? 'bg-error/10' : 'bg-warning/10'
            }`}>
              <Icon 
                name={getStatusIcon(file?.status)} 
                size={20} 
                className={`${getStatusColor(file?.status)} ${
                  file?.status === 'processing' ? 'animate-spin' : ''
                }`} 
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <p className="font-medium text-foreground text-sm truncate">
                  {file?.name}
                </p>
                <span className="text-xs text-muted-foreground ml-2">
                  {formatFileSize(file?.size)}
                </span>
              </div>

              {file?.status === 'processing' && (
                <div className="w-full bg-muted rounded-full h-2 mb-1">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all duration-300"
                    style={{ width: `${file?.progress || 0}%` }}
                  />
                </div>
              )}

              <div className="flex items-center justify-between">
                <p className={`text-xs ${getStatusColor(file?.status)}`}>
                  {file?.status === 'processing' && `${file?.progress || 0}% complete`}
                  {file?.status === 'completed' && 'Ready for editing'}
                  {file?.status === 'error' && file?.error}
                  {file?.status === 'pending' && 'Waiting to process'}
                </p>
                {file?.status === 'completed' && (
                  <button className="text-xs text-primary hover:text-primary/80 transition-smooth">
                    Open Editor
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {files?.some(f => f?.status === 'completed') && (
        <div className="mt-4 pt-4 border-t border-border text-center">
          <p className="text-sm text-muted-foreground mb-3">
            {files?.filter(f => f?.status === 'completed')?.length} file(s) ready for editing
          </p>
          <button className="text-primary hover:text-primary/80 text-sm font-medium transition-smooth">
            Continue to Editor →
          </button>
        </div>
      )}
    </div>
  );
};

export default UploadProgress;