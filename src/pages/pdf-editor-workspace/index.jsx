import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import HeaderNavigation from '../../components/ui/HeaderNavigation';
import DocumentHeader from './components/DocumentHeader';
import EditingToolbar from './components/EditingToolbar';
import ThumbnailSidebar from './components/ThumbnailSidebar';
import PdfCanvas from './components/PdfCanvas';
import PropertiesPanel from './components/PropertiesPanel';
import StatusBar from './components/StatusBar';

const PdfEditorWorkspace = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Document state
  const [documentName, setDocumentName] = useState('Sample_Document.pdf');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(5);
  const [zoomLevel, setZoomLevel] = useState(100);
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editingStatus, setEditingStatus] = useState('ready');
  const [lastSaved, setLastSaved] = useState(new Date());

  // UI state
  const [selectedTool, setSelectedTool] = useState('select');
  const [isThumbnailCollapsed, setIsThumbnailCollapsed] = useState(false);
  const [isPropertiesPanelVisible, setIsPropertiesPanelVisible] = useState(true);
  const [selectedElement, setSelectedElement] = useState(null);

  // Annotations and elements
  const [annotations, setAnnotations] = useState([
    {
      id: 1,
      type: 'text',
      x: 100,
      y: 200,
      page: 1,
      content: 'Sample Text Overlay',
      fontSize: 16,
      color: '#000000',
      fontFamily: 'Arial',
      bold: false,
      italic: false
    },
    {
      id: 2,
      type: 'highlight',
      x: 150,
      y: 300,
      page: 1,
      width: 200,
      height: 20,
      color: '#ffff00',
      opacity: 50
    }
  ]);

  // History management
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  // Mock pages data
  const [pages, setPages] = useState([
    { id: 1, number: 1, thumbnail: '/api/placeholder/120/150', rotation: 0 },
    { id: 2, number: 2, thumbnail: '/api/placeholder/120/150', rotation: 0 },
    { id: 3, number: 3, thumbnail: '/api/placeholder/120/150', rotation: 0 },
    { id: 4, number: 4, thumbnail: '/api/placeholder/120/150', rotation: 0 },
    { id: 5, number: 5, thumbnail: '/api/placeholder/120/150', rotation: 0 }
  ]);

  // Initialize document from location state
  useEffect(() => {
    if (location?.state?.documentName) {
      setDocumentName(location?.state?.documentName);
    }
  }, [location?.state]);

  // Auto-save functionality
  useEffect(() => {
    if (hasUnsavedChanges) {
      const autoSaveTimer = setTimeout(() => {
        handleSave();
      }, 30000); // Auto-save after 30 seconds

      return () => clearTimeout(autoSaveTimer);
    }
  }, [hasUnsavedChanges]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e?.ctrlKey || e?.metaKey) {
        switch (e?.key) {
          case 'z':
            e?.preventDefault();
            if (e?.shiftKey) {
              handleRedo();
            } else {
              handleUndo();
            }
            break;
          case 's':
            e?.preventDefault();
            handleSave();
            break;
          case '=': case'+':
            e?.preventDefault();
            setZoomLevel(prev => Math.min(200, prev + 25));
            break;
          case '-':
            e?.preventDefault();
            setZoomLevel(prev => Math.max(25, prev - 25));
            break;
          default:
            break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleDocumentNameChange = (newName) => {
    setDocumentName(newName);
    setHasUnsavedChanges(true);
  };

  const handleSave = async () => {
    setIsSaving(true);
    setEditingStatus('saving');
    
    // Simulate save operation
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSaving(false);
    setHasUnsavedChanges(false);
    setEditingStatus('saved');
    setLastSaved(new Date());
    
    // Reset status after 3 seconds
    setTimeout(() => {
      setEditingStatus('ready');
    }, 3000);
  };

  const handleExport = () => {
    // Simulate export functionality
    const link = document.createElement('a');
    link.href = '#';
    link.download = documentName;
    link?.click();
  };

  const handleShare = async () => {
    try {
      // Check if Web Share API is supported and available
      if (navigator?.share && navigator?.canShare) {
        const shareData = {
          title: documentName,
          text: `Check out this PDF document: ${documentName}`,
          url: window?.location?.href
        };

        // Check if the data can be shared
        if (navigator?.canShare(shareData)) {
          await navigator?.share(shareData);
          return;
        }
      } else if (navigator?.share) {
        // Fallback for browsers that support share but not canShare
        await navigator?.share({
          title: documentName,
          text: `Check out this PDF document: ${documentName}`,
          url: window?.location?.href
        });
        return;
      }
    } catch (error) {
      console.warn('Web Share API failed:', error?.message);
      // Continue to fallback options
    }

    // Fallback 1: Try to copy link to clipboard
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator?.clipboard?.writeText(window?.location?.href);
        
        // Show user feedback that link was copied
        setEditingStatus('link-copied');
        setTimeout(() => {
          setEditingStatus('ready');
        }, 3000);
        
        return;
      }
    } catch (clipboardError) {
      console.warn('Clipboard API failed:', clipboardError?.message);
    }

    // Fallback 2: Create a temporary input element to copy text
    try {
      const tempInput = document?.createElement('input');
      tempInput.value = window?.location?.href;
      document?.body?.appendChild(tempInput);
      tempInput?.select();
      document?.execCommand('copy');
      document?.body?.removeChild(tempInput);
      
      // Show user feedback that link was copied
      setEditingStatus('link-copied');
      setTimeout(() => {
        setEditingStatus('ready');
      }, 3000);
      
    } catch (fallbackError) {
      console.error('All sharing methods failed:', fallbackError?.message);
      
      // Final fallback: Show modal with shareable link
      const shareUrl = window?.location?.href;
      const message = `Share this PDF document:\n\n${documentName}\n\n${shareUrl}\n\nCopy the link above to share.`;
      
      if (window?.prompt) {
        window?.prompt('Copy this link to share:', shareUrl);
      } else {
        alert(message);
      }
    }
  };

  const handleClose = () => {
    if (hasUnsavedChanges) {
      const shouldSave = window.confirm('You have unsaved changes. Do you want to save before closing?');
      if (shouldSave) {
        handleSave();
      }
    }
    navigate('/file-upload-interface');
  };

  const handleToolSelect = (toolId) => {
    setSelectedTool(toolId);
    setSelectedElement(null);
  };

  const handleAnnotationAdd = (annotation) => {
    const newAnnotation = { ...annotation, id: Date.now() };
    setAnnotations(prev => [...prev, newAnnotation]);
    setHasUnsavedChanges(true);
    setEditingStatus('editing');
  };

  const handleAnnotationSelect = (annotation) => {
    setSelectedElement(annotation);
  };

  const handleElementUpdate = (elementId, updates) => {
    setAnnotations(prev => 
      prev?.map(annotation => 
        annotation?.id === elementId 
          ? { ...annotation, ...updates }
          : annotation
      )
    );
    setHasUnsavedChanges(true);
    setEditingStatus('editing');
  };

  const handleElementDelete = (elementId) => {
    setAnnotations(prev => prev?.filter(annotation => annotation?.id !== elementId));
    setSelectedElement(null);
    setHasUnsavedChanges(true);
    setEditingStatus('editing');
  };

  const handlePageSelect = (pageNumber) => {
    setCurrentPage(pageNumber);
    setSelectedElement(null);
  };

  const handlePageReorder = (draggedPageId, targetPageId) => {
    const draggedIndex = pages?.findIndex(p => p?.id === draggedPageId);
    const targetIndex = pages?.findIndex(p => p?.id === targetPageId);
    
    const newPages = [...pages];
    const [draggedPage] = newPages?.splice(draggedIndex, 1);
    newPages?.splice(targetIndex, 0, draggedPage);
    
    // Update page numbers
    const updatedPages = newPages?.map((page, index) => ({
      ...page,
      number: index + 1
    }));
    
    setPages(updatedPages);
    setHasUnsavedChanges(true);
  };

  const handlePageDuplicate = (pageId) => {
    const pageIndex = pages?.findIndex(p => p?.id === pageId);
    const pageToDuplicate = pages?.[pageIndex];
    const newPage = {
      ...pageToDuplicate,
      id: Date.now(),
      number: pageToDuplicate?.number + 1
    };
    
    const newPages = [...pages];
    newPages?.splice(pageIndex + 1, 0, newPage);
    
    // Update page numbers for subsequent pages
    const updatedPages = newPages?.map((page, index) => ({
      ...page,
      number: index + 1
    }));
    
    setPages(updatedPages);
    setTotalPages(updatedPages?.length);
    setHasUnsavedChanges(true);
  };

  const handlePageDelete = (pageId) => {
    if (pages?.length <= 1) return; // Don't delete the last page
    
    const newPages = pages?.filter(p => p?.id !== pageId);
    const updatedPages = newPages?.map((page, index) => ({
      ...page,
      number: index + 1
    }));
    
    setPages(updatedPages);
    setTotalPages(updatedPages?.length);
    
    // Adjust current page if necessary
    if (currentPage > updatedPages?.length) {
      setCurrentPage(updatedPages?.length);
    }
    
    setHasUnsavedChanges(true);
  };

  const handlePageRotate = (pageId) => {
    setPages(prev => 
      prev?.map(page => 
        page?.id === pageId 
          ? { ...page, rotation: (page?.rotation + 90) % 360 }
          : page
      )
    );
    setHasUnsavedChanges(true);
  };

  const handleUndo = () => {
    if (historyIndex > 0) {
      setHistoryIndex(historyIndex - 1);
      // Implement undo logic here
    }
  };

  const handleRedo = () => {
    if (historyIndex < history?.length - 1) {
      setHistoryIndex(historyIndex + 1);
      // Implement redo logic here
    }
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header Navigation */}
      <HeaderNavigation />
      {/* Document Header */}
      <DocumentHeader
        documentName={documentName}
        onDocumentNameChange={handleDocumentNameChange}
        onSave={handleSave}
        onExport={handleExport}
        onShare={handleShare}
        onClose={handleClose}
        isSaving={isSaving}
        hasUnsavedChanges={hasUnsavedChanges}
      />
      {/* Editing Toolbar */}
      <EditingToolbar
        selectedTool={selectedTool}
        onToolSelect={handleToolSelect}
        onUndo={handleUndo}
        onRedo={handleRedo}
        canUndo={historyIndex > 0}
        canRedo={historyIndex < history?.length - 1}
        onSave={handleSave}
        onExport={handleExport}
        isSaving={isSaving}
      />
      {/* Main Content Area */}
      <div className="flex-1 flex overflow-hidden">
        {/* Thumbnail Sidebar */}
        <ThumbnailSidebar
          isCollapsed={isThumbnailCollapsed}
          onToggle={() => setIsThumbnailCollapsed(!isThumbnailCollapsed)}
          pages={pages}
          currentPage={currentPage}
          onPageSelect={handlePageSelect}
          onPageReorder={handlePageReorder}
          onPageDuplicate={handlePageDuplicate}
          onPageDelete={handlePageDelete}
          onPageRotate={handlePageRotate}
        />

        {/* PDF Canvas */}
        <div className="flex-1 flex flex-col">
          <PdfCanvas
            currentPage={currentPage}
            totalPages={totalPages}
            zoomLevel={zoomLevel}
            onZoomChange={setZoomLevel}
            onPageChange={setCurrentPage}
            selectedTool={selectedTool}
            annotations={annotations}
            onAnnotationAdd={handleAnnotationAdd}
            onAnnotationSelect={handleAnnotationSelect}
            selectedAnnotation={selectedElement}
            className="flex-1"
          />
        </div>

        {/* Properties Panel */}
        <PropertiesPanel
          isVisible={isPropertiesPanelVisible}
          onToggle={() => setIsPropertiesPanelVisible(!isPropertiesPanelVisible)}
          selectedElement={selectedElement}
          onElementUpdate={handleElementUpdate}
          onElementDelete={handleElementDelete}
        />
      </div>
      {/* Status Bar */}
      <StatusBar
        documentName={documentName}
        currentPage={currentPage}
        totalPages={totalPages}
        zoomLevel={zoomLevel}
        selectedTool={selectedTool}
        editingStatus={editingStatus}
        wordCount={1247}
        fileSize="2.4 MB"
        lastSaved={lastSaved}
        onZoomChange={setZoomLevel}
      />
    </div>
  );
};

export default PdfEditorWorkspace;