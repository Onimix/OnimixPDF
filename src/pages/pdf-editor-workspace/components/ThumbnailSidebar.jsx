import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ThumbnailSidebar = ({
  isCollapsed = false,
  onToggle = () => {},
  pages = [],
  currentPage = 1,
  onPageSelect = () => {},
  onPageReorder = () => {},
  onPageDuplicate = () => {},
  onPageDelete = () => {},
  onPageRotate = () => {},
  className = ''
}) => {
  const [draggedPage, setDraggedPage] = useState(null);
  const [dragOverPage, setDragOverPage] = useState(null);

  // Mock page data if none provided
  const mockPages = pages?.length > 0 ? pages : [
    { id: 1, number: 1, thumbnail: '/api/placeholder/120/150', rotation: 0 },
    { id: 2, number: 2, thumbnail: '/api/placeholder/120/150', rotation: 0 },
    { id: 3, number: 3, thumbnail: '/api/placeholder/120/150', rotation: 0 },
    { id: 4, number: 4, thumbnail: '/api/placeholder/120/150', rotation: 0 },
    { id: 5, number: 5, thumbnail: '/api/placeholder/120/150', rotation: 0 }
  ];

  const handleDragStart = (e, page) => {
    setDraggedPage(page);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e, page) => {
    e?.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverPage(page);
  };

  const handleDragLeave = () => {
    setDragOverPage(null);
  };

  const handleDrop = (e, targetPage) => {
    e?.preventDefault();
    if (draggedPage && targetPage && draggedPage?.id !== targetPage?.id) {
      onPageReorder(draggedPage?.id, targetPage?.id);
    }
    setDraggedPage(null);
    setDragOverPage(null);
  };

  const handlePageAction = (action, page, e) => {
    e?.stopPropagation();
    switch (action) {
      case 'duplicate':
        onPageDuplicate(page?.id);
        break;
      case 'delete':
        onPageDelete(page?.id);
        break;
      case 'rotate':
        onPageRotate(page?.id);
        break;
      default:
        break;
    }
  };

  if (isCollapsed) {
    return (
      <div className={`w-12 bg-surface border-r border-border flex flex-col ${className}`}>
        <div className="p-2 border-b border-border">
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggle}
            iconName="PanelLeft"
            className="w-8 h-8"
          />
        </div>
        <div className="flex-1 flex flex-col items-center py-2 space-y-2">
          {mockPages?.slice(0, 3)?.map((page) => (
            <div
              key={page?.id}
              className={`w-8 h-10 bg-background border border-border rounded cursor-pointer transition-all ${
                currentPage === page?.number ? 'ring-2 ring-primary' : 'hover:ring-1 hover:ring-muted-foreground'
              }`}
              onClick={() => onPageSelect(page?.number)}
            />
          ))}
          {mockPages?.length > 3 && (
            <div className="text-xs text-muted-foreground">+{mockPages?.length - 3}</div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className={`w-64 bg-surface border-r border-border flex flex-col ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <Icon name="FileText" size={16} className="text-muted-foreground" />
          <span className="font-medium text-sm">Pages</span>
          <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
            {mockPages?.length}
          </span>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggle}
          iconName="PanelLeftClose"
          className="w-8 h-8"
        />
      </div>
      {/* Page Thumbnails */}
      <div className="flex-1 overflow-y-auto p-2">
        <div className="space-y-2">
          {mockPages?.map((page) => (
            <div
              key={page?.id}
              className={`group relative p-2 rounded-lg border-2 transition-all cursor-pointer ${
                currentPage === page?.number
                  ? 'border-primary bg-primary/5'
                  : dragOverPage?.id === page?.id
                  ? 'border-accent bg-accent/5' :'border-transparent hover:border-muted-foreground hover:bg-muted/50'
              }`}
              draggable
              onDragStart={(e) => handleDragStart(e, page)}
              onDragOver={(e) => handleDragOver(e, page)}
              onDragLeave={handleDragLeave}
              onDrop={(e) => handleDrop(e, page)}
              onClick={() => onPageSelect(page?.number)}
            >
              {/* Thumbnail */}
              <div className="relative">
                <div
                  className="w-full h-32 bg-white border border-border rounded shadow-sm flex items-center justify-center"
                  style={{ transform: `rotate(${page?.rotation}deg)` }}
                >
                  <div className="text-xs text-muted-foreground text-center p-2">
                    <Icon name="FileText" size={24} className="mx-auto mb-1" />
                    <div>Page {page?.number}</div>
                    <div className="text-[10px] mt-1">PDF Content Preview</div>
                  </div>
                </div>

                {/* Page Actions */}
                <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="flex space-x-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => handlePageAction('rotate', page, e)}
                      iconName="RotateCw"
                      className="w-6 h-6 bg-background/80 hover:bg-background"
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => handlePageAction('duplicate', page, e)}
                      iconName="Copy"
                      className="w-6 h-6 bg-background/80 hover:bg-background"
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => handlePageAction('delete', page, e)}
                      iconName="Trash2"
                      className="w-6 h-6 bg-background/80 hover:bg-background text-error hover:text-error"
                    />
                  </div>
                </div>

                {/* Drag Handle */}
                <div className="absolute top-1 left-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Icon name="GripVertical" size={14} className="text-muted-foreground" />
                </div>
              </div>

              {/* Page Info */}
              <div className="mt-2 text-center">
                <div className="text-xs font-medium">Page {page?.number}</div>
                {page?.rotation !== 0 && (
                  <div className="text-[10px] text-muted-foreground">
                    Rotated {page?.rotation}°
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Footer Actions */}
      <div className="p-2 border-t border-border">
        <div className="grid grid-cols-2 gap-1">
          <Button
            variant="outline"
            size="sm"
            iconName="Plus"
            iconPosition="left"
            className="text-xs"
          >
            Add Page
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Upload"
            iconPosition="left"
            className="text-xs"
          >
            Insert
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ThumbnailSidebar;