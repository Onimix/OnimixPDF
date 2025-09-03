import React, { useState, useRef, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PdfCanvas = ({ 
  currentPage = 1, 
  totalPages = 1, 
  zoomLevel = 100,
  onZoomChange = () => {},
  onPageChange = () => {},
  selectedTool = 'select',
  annotations = [],
  onAnnotationAdd = () => {},
  onAnnotationSelect = () => {},
  selectedAnnotation = null,
  className = ''
}) => {
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawingPath, setDrawingPath] = useState([]);
  const [canvasSize, setCanvasSize] = useState({ width: 800, height: 1000 });

  // Mock PDF page content
  const mockPdfContent = `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.

Section 1: Introduction
This document demonstrates the PDF editing capabilities of OnimixPDF. Users can add text overlays, annotations, and perform various editing operations directly in the browser.

Section 2: Features
• Text overlay with font customization
• Annotation tools (highlight, underline, strikethrough)
• Image insertion and manipulation
• Digital signature support
• Page management and reordering

Section 3: Privacy
All processing happens locally in your browser. No documents are uploaded to servers, ensuring complete privacy and security of your sensitive information.`;

  useEffect(() => {
    const updateCanvasSize = () => {
      if (canvasRef?.current) {
        const container = canvasRef?.current?.parentElement;
        const containerWidth = container?.clientWidth - 40; // Account for padding
        const aspectRatio = 8.5 / 11; // Standard letter size
        const width = Math.min(containerWidth, 800);
        const height = width / aspectRatio;
        
        setCanvasSize({ width, height });
      }
    };

    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);
    return () => window.removeEventListener('resize', updateCanvasSize);
  }, []);

  const handleMouseDown = (e) => {
    if (selectedTool === 'pen') {
      setIsDrawing(true);
      const rect = canvasRef?.current?.getBoundingClientRect();
      const x = e?.clientX - rect?.left;
      const y = e?.clientY - rect?.top;
      setDrawingPath([{ x, y }]);
    }
  };

  const handleMouseMove = (e) => {
    if (isDrawing && selectedTool === 'pen') {
      const rect = canvasRef?.current?.getBoundingClientRect();
      const x = e?.clientX - rect?.left;
      const y = e?.clientY - rect?.top;
      setDrawingPath(prev => [...prev, { x, y }]);
    }
  };

  const handleMouseUp = () => {
    if (isDrawing && selectedTool === 'pen') {
      setIsDrawing(false);
      onAnnotationAdd({
        id: Date.now(),
        type: 'drawing',
        path: drawingPath,
        page: currentPage,
        color: '#000000',
        strokeWidth: 2
      });
      setDrawingPath([]);
    }
  };

  const handleCanvasClick = (e) => {
    if (selectedTool === 'text') {
      const rect = canvasRef?.current?.getBoundingClientRect();
      const x = e?.clientX - rect?.left;
      const y = e?.clientY - rect?.top;
      
      onAnnotationAdd({
        id: Date.now(),
        type: 'text',
        x,
        y,
        page: currentPage,
        content: 'New Text',
        fontSize: 16,
        color: '#000000',
        fontFamily: 'Arial'
      });
    }
  };

  const zoomOptions = [25, 50, 75, 100, 125, 150, 200];

  return (
    <div className={`flex flex-col h-full bg-background ${className}`}>
      {/* Canvas Controls */}
      <div className="flex items-center justify-between p-4 border-b border-border bg-surface">
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(Math.max(1, currentPage - 1))}
            disabled={currentPage <= 1}
            iconName="ChevronLeft"
            iconPosition="left"
          >
            Previous
          </Button>
          
          <div className="flex items-center space-x-2 px-3 py-1 bg-background border border-border rounded-lg">
            <span className="text-sm font-medium">{currentPage}</span>
            <span className="text-sm text-muted-foreground">of</span>
            <span className="text-sm font-medium">{totalPages}</span>
          </div>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage >= totalPages}
            iconName="ChevronRight"
            iconPosition="right"
          >
            Next
          </Button>
        </div>

        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onZoomChange(Math.max(25, zoomLevel - 25))}
            disabled={zoomLevel <= 25}
            iconName="ZoomOut"
          />
          
          <select
            value={zoomLevel}
            onChange={(e) => onZoomChange(parseInt(e?.target?.value))}
            className="px-3 py-1 text-sm border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-ring"
          >
            {zoomOptions?.map(zoom => (
              <option key={zoom} value={zoom}>{zoom}%</option>
            ))}
          </select>
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => onZoomChange(Math.min(200, zoomLevel + 25))}
            disabled={zoomLevel >= 200}
            iconName="ZoomIn"
          />
          
          <Button
            variant="outline"
            size="sm"
            onClick={() => onZoomChange(100)}
            iconName="Maximize"
          />
        </div>
      </div>
      {/* Canvas Area */}
      <div className="flex-1 overflow-auto bg-muted p-4">
        <div className="flex justify-center">
          <div 
            className="relative bg-white shadow-floating border border-border"
            style={{ 
              width: canvasSize?.width * (zoomLevel / 100),
              height: canvasSize?.height * (zoomLevel / 100),
              transform: `scale(${zoomLevel / 100})`,
              transformOrigin: 'top center'
            }}
          >
            {/* PDF Content */}
            <div 
              ref={canvasRef}
              className="absolute inset-0 p-8 cursor-crosshair"
              style={{ fontSize: `${14 * (zoomLevel / 100)}px` }}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onClick={handleCanvasClick}
            >
              <div className="whitespace-pre-line text-foreground leading-relaxed">
                {mockPdfContent}
              </div>

              {/* Render Annotations */}
              {annotations?.filter(annotation => annotation?.page === currentPage)?.map(annotation => (
                  <div
                    key={annotation?.id}
                    className={`absolute cursor-pointer ${
                      selectedAnnotation?.id === annotation?.id ? 'ring-2 ring-primary' : ''
                    }`}
                    style={{
                      left: annotation?.x,
                      top: annotation?.y,
                      color: annotation?.color
                    }}
                    onClick={(e) => {
                      e?.stopPropagation();
                      onAnnotationSelect(annotation);
                    }}
                  >
                    {annotation?.type === 'text' && (
                      <div
                        style={{
                          fontSize: annotation?.fontSize,
                          fontFamily: annotation?.fontFamily,
                          fontWeight: annotation?.bold ? 'bold' : 'normal',
                          fontStyle: annotation?.italic ? 'italic' : 'normal'
                        }}
                      >
                        {annotation?.content}
                      </div>
                    )}
                    
                    {annotation?.type === 'highlight' && (
                      <div
                        className="absolute bg-yellow-300 opacity-50"
                        style={{
                          width: annotation?.width,
                          height: annotation?.height
                        }}
                      />
                    )}
                  </div>
                ))}

              {/* Drawing Path */}
              {drawingPath?.length > 0 && (
                <svg className="absolute inset-0 pointer-events-none">
                  <path
                    d={`M ${drawingPath?.map(point => `${point?.x},${point?.y}`)?.join(' L ')}`}
                    stroke="#000000"
                    strokeWidth="2"
                    fill="none"
                  />
                </svg>
              )}
            </div>
          </div>
        </div>
      </div>
      {/* Status Bar */}
      <div className="flex items-center justify-between px-4 py-2 border-t border-border bg-surface text-sm text-muted-foreground">
        <div className="flex items-center space-x-4">
          <span>Page {currentPage} of {totalPages}</span>
          <span>Zoom: {zoomLevel}%</span>
          <span>Tool: {selectedTool}</span>
        </div>
        <div className="flex items-center space-x-2">
          <Icon name="MousePointer" size={14} />
          <span>Click to add {selectedTool === 'text' ? 'text' : selectedTool === 'pen' ? 'drawing' : 'annotation'}</span>
        </div>
      </div>
    </div>
  );
};

export default PdfCanvas;