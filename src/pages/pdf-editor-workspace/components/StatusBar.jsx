import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StatusBar = ({
  documentName = '',
  currentPage = 1,
  totalPages = 1,
  zoomLevel = 100,
  selectedTool = 'select',
  editingStatus = 'ready',
  wordCount = 0,
  fileSize = '',
  lastSaved = null,
  onZoomChange = () => {},
  className = ''
}) => {
  const getStatusIcon = () => {
    switch (editingStatus) {
      case 'saving':
        return { icon: 'Loader2', color: 'text-warning', spin: true };
      case 'saved':
        return { icon: 'Check', color: 'text-success', spin: false };
      case 'error':
        return { icon: 'AlertCircle', color: 'text-error', spin: false };
      case 'editing':
        return { icon: 'Edit', color: 'text-accent', spin: false };
      default:
        return { icon: 'FileText', color: 'text-muted-foreground', spin: false };
    }
  };

  const getStatusText = () => {
    switch (editingStatus) {
      case 'saving':
        return 'Saving...';
      case 'saved':
        return 'All changes saved';
      case 'error':
        return 'Error saving';
      case 'editing':
        return 'Editing';
      default:
        return 'Ready';
    }
  };

  const formatLastSaved = (timestamp) => {
    if (!timestamp) return 'Never';
    const now = new Date();
    const saved = new Date(timestamp);
    const diffMs = now - saved;
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
    return saved?.toLocaleDateString();
  };

  const statusInfo = getStatusIcon();

  return (
    <div className={`bg-surface border-t border-border px-4 py-2 text-xs ${className}`}>
      <div className="flex items-center justify-between">
        {/* Left Section - Document Info */}
        <div className="flex items-center space-x-4">
          {/* Document Status */}
          <div className="flex items-center space-x-2">
            <Icon 
              name={statusInfo?.icon} 
              size={14} 
              className={`${statusInfo?.color} ${statusInfo?.spin ? 'animate-spin' : ''}`} 
            />
            <span className={statusInfo?.color}>{getStatusText()}</span>
          </div>

          <div className="w-px h-4 bg-border" />

          {/* Document Name */}
          <div className="flex items-center space-x-2">
            <Icon name="FileText" size={14} className="text-muted-foreground" />
            <span className="font-medium text-foreground max-w-48 truncate">
              {documentName || 'Untitled Document'}
            </span>
          </div>

          <div className="w-px h-4 bg-border" />

          {/* Page Info */}
          <div className="flex items-center space-x-2">
            <Icon name="BookOpen" size={14} className="text-muted-foreground" />
            <span className="text-muted-foreground">
              Page {currentPage} of {totalPages}
            </span>
          </div>

          {/* File Size */}
          {fileSize && (
            <>
              <div className="w-px h-4 bg-border" />
              <div className="flex items-center space-x-2">
                <Icon name="HardDrive" size={14} className="text-muted-foreground" />
                <span className="text-muted-foreground">{fileSize}</span>
              </div>
            </>
          )}
        </div>

        {/* Right Section - Tools & Settings */}
        <div className="flex items-center space-x-4">
          {/* Word Count */}
          {wordCount > 0 && (
            <>
              <div className="flex items-center space-x-2">
                <Icon name="Type" size={14} className="text-muted-foreground" />
                <span className="text-muted-foreground">{wordCount?.toLocaleString()} words</span>
              </div>
              <div className="w-px h-4 bg-border" />
            </>
          )}

          {/* Current Tool */}
          <div className="flex items-center space-x-2">
            <Icon name="Tool" size={14} className="text-muted-foreground" />
            <span className="text-muted-foreground capitalize">{selectedTool}</span>
          </div>

          <div className="w-px h-4 bg-border" />

          {/* Zoom Controls */}
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onZoomChange(Math.max(25, zoomLevel - 25))}
              disabled={zoomLevel <= 25}
              iconName="ZoomOut"
              className="w-6 h-6"
            />
            
            <div className="flex items-center space-x-1 min-w-16">
              <Icon name="Search" size={14} className="text-muted-foreground" />
              <span className="text-muted-foreground font-mono">{zoomLevel}%</span>
            </div>
            
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onZoomChange(Math.min(200, zoomLevel + 25))}
              disabled={zoomLevel >= 200}
              iconName="ZoomIn"
              className="w-6 h-6"
            />
          </div>

          <div className="w-px h-4 bg-border" />

          {/* Last Saved */}
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={14} className="text-muted-foreground" />
            <span className="text-muted-foreground">
              Saved {formatLastSaved(lastSaved)}
            </span>
          </div>

          {/* Connection Status */}
          <div className="flex items-center space-x-2">
            <Icon name="Wifi" size={14} className="text-success" />
            <span className="text-success">Online</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatusBar;