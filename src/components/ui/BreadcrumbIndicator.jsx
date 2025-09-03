import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const BreadcrumbIndicator = ({ 
  documentName = '', 
  editingStatus = 'idle', 
  onBackToUpload = () => {},
  className = '' 
}) => {
  const navigate = useNavigate();

  const handleBackToUpload = () => {
    navigate('/file-upload-interface');
    onBackToUpload();
  };

  const getStatusIcon = () => {
    switch (editingStatus) {
      case 'saving':
        return 'Loader2';
      case 'saved':
        return 'Check';
      case 'error':
        return 'AlertCircle';
      default:
        return 'FileText';
    }
  };

  const getStatusText = () => {
    switch (editingStatus) {
      case 'saving':
        return 'Saving...';
      case 'saved':
        return 'Saved';
      case 'error':
        return 'Error';
      case 'editing':
        return 'Editing';
      default:
        return 'Ready';
    }
  };

  const getStatusColor = () => {
    switch (editingStatus) {
      case 'saving':
        return 'text-warning';
      case 'saved':
        return 'text-success';
      case 'error':
        return 'text-error';
      case 'editing':
        return 'text-accent';
      default:
        return 'text-muted-foreground';
    }
  };

  return (
    <div className={`bg-surface border-b border-border px-4 py-3 ${className}`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-4">
          {/* Back Button */}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleBackToUpload}
            iconName="ArrowLeft"
            iconPosition="left"
            className="text-muted-foreground hover:text-foreground"
          >
            Back to Upload
          </Button>

          {/* Separator */}
          <div className="w-px h-4 bg-border" />

          {/* Document Info */}
          <div className="flex items-center space-x-3">
            <Icon name="FileText" size={16} className="text-muted-foreground" />
            <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-2">
              <span className="font-medium text-foreground font-mono text-sm">
                {documentName || 'Untitled Document'}
              </span>
              <div className={`flex items-center space-x-1 text-xs ${getStatusColor()}`}>
                <Icon 
                  name={getStatusIcon()} 
                  size={12} 
                  className={editingStatus === 'saving' ? 'animate-spin' : ''} 
                />
                <span>{getStatusText()}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Download"
            iconPosition="left"
            className="hidden sm:flex"
          >
            Export
          </Button>
          <Button
            variant="default"
            size="sm"
            iconName="Save"
            iconPosition="left"
            disabled={editingStatus === 'saving'}
            loading={editingStatus === 'saving'}
          >
            Save
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BreadcrumbIndicator;