import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import HeaderNavigation from '../../components/ui/HeaderNavigation';
import FileDropZone from './components/FileDropZone';
import PrivacyAssurance from './components/PrivacyAssurance';
import FileValidation from './components/FileValidation';
import UploadProgress from './components/UploadProgress';
import RecentFiles from './components/RecentFiles';
import SampleFiles from './components/SampleFiles';
import UploadMethods from './components/UploadMethods';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const FileUploadInterface = () => {
  const navigate = useNavigate();
  const [uploadState, setUploadState] = useState('idle'); // idle, uploading, completed
  const [processingFiles, setProcessingFiles] = useState([]);
  const [validationErrors, setValidationErrors] = useState([]);
  const [selectedMethod, setSelectedMethod] = useState(null);

  const validateFiles = useCallback((files) => {
    const errors = [];
    const maxSize = 50 * 1024 * 1024; // 50MB
    const supportedTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/svg+xml'];

    files?.forEach((file, index) => {
      if (file?.size > maxSize) {
        errors?.push({
          title: 'File Too Large',
          message: `File size exceeds 50MB limit. Please compress or split the file.`,
          fileName: file?.name
        });
      }

      if (!supportedTypes?.includes(file?.type)) {
        errors?.push({
          title: 'Unsupported Format',
          message: `Only PDF, JPG, PNG, and SVG files are supported.`,
          fileName: file?.name
        });
      }
    });

    return errors;
  }, []);

  const processFiles = useCallback(async (files) => {
    const validationErrors = validateFiles(files);
    
    if (validationErrors?.length > 0) {
      setValidationErrors(validationErrors);
      return;
    }

    setValidationErrors([]);
    setUploadState('uploading');

    const fileProcessors = files?.map((file, index) => ({
      id: index,
      name: file?.name,
      size: file?.size,
      status: 'processing',
      progress: 0,
      file: file
    }));

    setProcessingFiles(fileProcessors);

    // Simulate file processing
    for (let i = 0; i < fileProcessors?.length; i++) {
      const processor = fileProcessors?.[i];
      
      // Simulate progress updates
      for (let progress = 0; progress <= 100; progress += 20) {
        await new Promise(resolve => setTimeout(resolve, 200));
        
        setProcessingFiles(prev => prev?.map(p => 
          p?.id === processor?.id ? { ...p, progress } : p
        ));
      }

      // Mark as completed
      setProcessingFiles(prev => prev?.map(p => 
        p?.id === processor?.id ? { ...p, status: 'completed', progress: 100 } : p
      ));
    }

    setUploadState('completed');
    
    // Auto-navigate to editor after a brief delay
    setTimeout(() => {
      navigate('/pdf-editor-workspace', { 
        state: { 
          files: fileProcessors?.map(p => p?.file),
          method: selectedMethod 
        }
      });
    }, 1500);
  }, [validateFiles, navigate, selectedMethod]);

  const handleFileSelect = useCallback((files) => {
    processFiles(files);
  }, [processFiles]);

  const handleMethodSelect = useCallback((methodId, files) => {
    setSelectedMethod(methodId);
    processFiles(files);
  }, [processFiles]);

  const handleSampleSelect = useCallback((sample) => {
    // Simulate sample file processing
    const mockFile = new File(['sample content'], sample.name, { type: 'application/pdf' });
    setSelectedMethod('sample');
    processFiles([mockFile]);
  }, [processFiles]);

  const handleRecentFileSelect = useCallback((file) => {
    navigate('/pdf-editor-workspace', { 
      state: { 
        recentFile: file 
      }
    });
  }, [navigate]);

  const handleCancelUpload = useCallback(() => {
    setUploadState('idle');
    setProcessingFiles([]);
    setValidationErrors([]);
    setSelectedMethod(null);
  }, []);

  const handleDismissError = useCallback((index) => {
    setValidationErrors(prev => prev?.filter((_, i) => i !== index));
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <HeaderNavigation />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Icon name="Upload" size={32} className="text-primary" />
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            Upload Your PDF Files
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Start editing your PDF documents with complete privacy. All processing happens locally in your browser.
          </p>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          {/* Upload Methods */}
          {uploadState === 'idle' && (
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-xl font-semibold text-foreground mb-2">
                  Choose Upload Method
                </h2>
                <p className="text-muted-foreground">
                  Select how you'd like to work with your files
                </p>
              </div>
              <UploadMethods onMethodSelect={handleMethodSelect} />
            </div>
          )}

          {/* File Drop Zone */}
          {uploadState === 'idle' && (
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-xl font-semibold text-foreground mb-2">
                  Or Drop Files Directly
                </h2>
                <p className="text-muted-foreground">
                  Drag and drop your PDF files or images to get started
                </p>
              </div>
              <FileDropZone 
                onFileSelect={handleFileSelect}
                isProcessing={uploadState === 'uploading'}
              />
            </div>
          )}

          {/* Validation Errors */}
          {validationErrors?.length > 0 && (
            <FileValidation 
              errors={validationErrors}
              onDismissError={handleDismissError}
            />
          )}

          {/* Upload Progress */}
          {uploadState === 'uploading' && (
            <UploadProgress 
              files={processingFiles}
              onCancel={handleCancelUpload}
            />
          )}

          {/* Success State */}
          {uploadState === 'completed' && (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Icon name="CheckCircle" size={32} className="text-success" />
              </div>
              <h2 className="text-2xl font-semibold text-foreground mb-4">
                Files Ready for Editing
              </h2>
              <p className="text-muted-foreground mb-6">
                Redirecting to the PDF editor workspace...
              </p>
              <div className="flex items-center justify-center space-x-2">
                <Icon name="Loader2" size={20} className="animate-spin text-primary" />
                <span className="text-sm text-muted-foreground">Loading editor...</span>
              </div>
            </div>
          )}

          {/* Privacy Assurance */}
          {uploadState === 'idle' && <PrivacyAssurance />}

          {/* Recent Files */}
          {uploadState === 'idle' && (
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-xl font-semibold text-foreground mb-2">
                  Continue Previous Work
                </h2>
                <p className="text-muted-foreground">
                  Quick access to your recently edited documents
                </p>
              </div>
              <RecentFiles onFileSelect={handleRecentFileSelect} />
            </div>
          )}

          {/* Sample Files */}
          {uploadState === 'idle' && (
            <div className="space-y-6">
              <div className="text-center">
                <h2 className="text-xl font-semibold text-foreground mb-2">
                  Try OnimixPDF Features
                </h2>
                <p className="text-muted-foreground">
                  Test our editing capabilities with sample documents
                </p>
              </div>
              <SampleFiles onSampleSelect={handleSampleSelect} />
            </div>
          )}
        </div>

        {/* Help Section */}
        {uploadState === 'idle' && (
          <div className="mt-16 text-center">
            <div className="bg-surface border border-border rounded-2xl p-8">
              <Icon name="HelpCircle" size={32} className="text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Need Help Getting Started?
              </h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                OnimixPDF supports PDF files up to 50MB and can convert images (JPG, PNG, SVG) to PDF format. 
                All processing happens in your browser for complete privacy.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button
                  variant="outline"
                  iconName="FileText"
                  iconPosition="left"
                  onClick={() => navigate('/privacy-policy')}
                >
                  Privacy Policy
                </Button>
                <Button
                  variant="outline"
                  iconName="MessageCircle"
                  iconPosition="left"
                  onClick={() => navigate('/contact-page')}
                >
                  Contact Support
                </Button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default FileUploadInterface;