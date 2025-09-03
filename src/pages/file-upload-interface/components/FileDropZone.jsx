import React, { useState, useCallback } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FileDropZone = ({ onFileSelect, isProcessing = false }) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [dragCounter, setDragCounter] = useState(0);

  const handleDragEnter = useCallback((e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setDragCounter(prev => prev + 1);
    if (e?.dataTransfer?.items && e?.dataTransfer?.items?.length > 0) {
      setIsDragOver(true);
    }
  }, []);

  const handleDragLeave = useCallback((e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setDragCounter(prev => prev - 1);
    if (dragCounter === 1) {
      setIsDragOver(false);
    }
  }, [dragCounter]);

  const handleDragOver = useCallback((e) => {
    e?.preventDefault();
    e?.stopPropagation();
  }, []);

  const handleDrop = useCallback((e) => {
    e?.preventDefault();
    e?.stopPropagation();
    setIsDragOver(false);
    setDragCounter(0);

    const files = Array.from(e?.dataTransfer?.files);
    if (files?.length > 0) {
      onFileSelect(files);
    }
  }, [onFileSelect]);

  const handleFileInput = useCallback((e) => {
    const files = Array.from(e?.target?.files);
    if (files?.length > 0) {
      onFileSelect(files);
    }
    e.target.value = '';
  }, [onFileSelect]);

  const handleBrowseClick = useCallback(() => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.pdf,image/*';
    input.multiple = true;
    input.onchange = handleFileInput;
    input?.click();
  }, [handleFileInput]);

  return (
    <div
      className={`relative border-2 border-dashed rounded-2xl p-8 sm:p-12 lg:p-16 text-center transition-all duration-300 ${
        isDragOver
          ? 'border-primary bg-primary/5 scale-[1.02]'
          : 'border-border hover:border-primary/50 hover:bg-muted/30'
      } ${isProcessing ? 'pointer-events-none opacity-50' : ''}`}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      {/* Upload Icon */}
      <div className={`mx-auto mb-6 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center transition-all duration-300 ${
        isDragOver ? 'bg-primary text-primary-foreground scale-110' : 'bg-muted text-muted-foreground'
      }`}>
        <Icon 
          name={isDragOver ? "FileCheck" : "Upload"} 
          size={32} 
          className={isDragOver ? 'animate-bounce' : ''} 
        />
      </div>

      {/* Main Message */}
      <div className="mb-6">
        <h3 className="text-xl sm:text-2xl font-semibold text-foreground mb-2">
          {isDragOver ? 'Drop your files here' : 'Drop PDF files here'}
        </h3>
        <p className="text-muted-foreground text-sm sm:text-base">
          Or click to browse and select files from your device
        </p>
      </div>

      {/* Browse Button */}
      <div className="mb-8">
        <Button
          variant="default"
          size="lg"
          onClick={handleBrowseClick}
          iconName="FolderOpen"
          iconPosition="left"
          disabled={isProcessing}
          className="min-w-44 min-h-44"
        >
          Browse Files
        </Button>
      </div>

      {/* Supported Formats */}
      <div className="text-xs sm:text-sm text-muted-foreground space-y-2">
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4">
          <span className="flex items-center space-x-1">
            <Icon name="FileText" size={14} />
            <span>PDF</span>
          </span>
          <span className="flex items-center space-x-1">
            <Icon name="Image" size={14} />
            <span>JPG, PNG</span>
          </span>
          <span className="flex items-center space-x-1">
            <Icon name="FileImage" size={14} />
            <span>SVG</span>
          </span>
        </div>
        <p>Maximum file size: 50MB per file</p>
      </div>

      {/* Processing Overlay */}
      {isProcessing && (
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm rounded-2xl flex items-center justify-center">
          <div className="text-center">
            <Icon name="Loader2" size={32} className="animate-spin text-primary mx-auto mb-2" />
            <p className="text-sm text-muted-foreground">Processing files...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default FileDropZone;