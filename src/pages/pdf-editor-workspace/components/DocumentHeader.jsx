import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const DocumentHeader = ({
  documentName = 'Untitled Document',
  onDocumentNameChange = () => {},
  onSave = () => {},
  onExport = () => {},
  onShare = () => {},
  onClose = () => {},
  isSaving = false,
  hasUnsavedChanges = false,
  className = ''
}) => {
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(documentName);

  const handleNameEdit = () => {
    setIsEditingName(true);
    setTempName(documentName);
  };

  const handleNameSave = () => {
    onDocumentNameChange(tempName);
    setIsEditingName(false);
  };

  const handleNameCancel = () => {
    setTempName(documentName);
    setIsEditingName(false);
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter') {
      handleNameSave();
    } else if (e?.key === 'Escape') {
      handleNameCancel();
    }
  };

  return (
    <div className={`bg-background border-b border-border px-4 py-3 ${className}`}>
      <div className="flex items-center justify-between">
        {/* Left Section - Document Info */}
        <div className="flex items-center space-x-4">
          {/* Document Icon */}
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <Icon name="FileText" size={16} color="white" />
          </div>

          {/* Document Name */}
          <div className="flex items-center space-x-2">
            {isEditingName ? (
              <div className="flex items-center space-x-2">
                <Input
                  type="text"
                  value={tempName}
                  onChange={(e) => setTempName(e?.target?.value)}
                  onKeyDown={handleKeyPress}
                  onBlur={handleNameSave}
                  className="w-64"
                  autoFocus
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleNameSave}
                  iconName="Check"
                  className="w-6 h-6 text-success"
                />
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleNameCancel}
                  iconName="X"
                  className="w-6 h-6 text-error"
                />
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <h1 className="text-lg font-semibold text-foreground max-w-64 truncate">
                  {documentName}
                </h1>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={handleNameEdit}
                  iconName="Edit2"
                  className="w-6 h-6 text-muted-foreground hover:text-foreground"
                />
              </div>
            )}

            {/* Unsaved Changes Indicator */}
            {hasUnsavedChanges && (
              <div className="flex items-center space-x-1 text-warning">
                <Icon name="Circle" size={8} className="fill-current" />
                <span className="text-xs">Unsaved changes</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Section - Actions */}
        <div className="flex items-center space-x-2">
          {/* Save Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={onSave}
            loading={isSaving}
            iconName="Save"
            iconPosition="left"
            disabled={!hasUnsavedChanges}
          >
            {isSaving ? 'Saving...' : 'Save'}
          </Button>

          {/* Export Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={onExport}
            iconName="Download"
            iconPosition="left"
          >
            Export
          </Button>

          {/* Share Button */}
          <Button
            variant="outline"
            size="sm"
            onClick={onShare}
            iconName="Share"
            iconPosition="left"
          >
            Share
          </Button>

          <div className="w-px h-6 bg-border mx-2" />

          {/* More Actions Menu */}
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              iconName="MoreVertical"
              className="w-8 h-8"
            />
          </div>

          {/* Close Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            iconName="X"
            className="w-8 h-8 text-muted-foreground hover:text-foreground"
          />
        </div>
      </div>
      {/* Document Metadata */}
      <div className="flex items-center space-x-4 mt-2 text-xs text-muted-foreground">
        <div className="flex items-center space-x-1">
          <Icon name="Calendar" size={12} />
          <span>Modified {new Date()?.toLocaleDateString()}</span>
        </div>
        
        <div className="w-px h-3 bg-border" />
        
        <div className="flex items-center space-x-1">
          <Icon name="User" size={12} />
          <span>You</span>
        </div>
        
        <div className="w-px h-3 bg-border" />
        
        <div className="flex items-center space-x-1">
          <Icon name="Shield" size={12} />
          <span>Private document</span>
        </div>
        
        <div className="w-px h-3 bg-border" />
        
        <div className="flex items-center space-x-1">
          <Icon name="HardDrive" size={12} />
          <span>Stored locally</span>
        </div>
      </div>
    </div>
  );
};

export default DocumentHeader;