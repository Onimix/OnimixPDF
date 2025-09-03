import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecentFiles = ({ onFileSelect }) => {
  const recentFiles = [
    {
      id: 1,
      name: 'Annual_Report_2024.pdf',
      size: '2.4 MB',
      pages: 24,
      lastModified: '2 hours ago',
      thumbnail: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=100&h=140&fit=crop&crop=top'
    },
    {
      id: 2,
      name: 'Contract_Agreement.pdf',
      size: '856 KB',
      pages: 8,
      lastModified: '1 day ago',
      thumbnail: 'https://images.pexels.com/photos/4386321/pexels-photo-4386321.jpeg?w=100&h=140&fit=crop&crop=top'
    },
    {
      id: 3,
      name: 'Marketing_Proposal.pdf',
      size: '1.8 MB',
      pages: 16,
      lastModified: '3 days ago',
      thumbnail: 'https://images.pixabay.com/photo/2016/11/30/20/58/programming-1873854_1280.png?w=100&h=140&fit=crop&crop=top'
    },
    {
      id: 4,
      name: 'Invoice_Template.pdf',
      size: '324 KB',
      pages: 2,
      lastModified: '1 week ago',
      thumbnail: 'https://images.unsplash.com/photo-1554224154-26032ffc0d07?w=100&h=140&fit=crop&crop=top'
    }
  ];

  const handleFileClick = (file) => {
    onFileSelect(file);
  };

  const handleDeleteFile = (e, fileId) => {
    e?.stopPropagation();
    // Handle file deletion from IndexedDB
    console.log('Delete file:', fileId);
  };

  if (recentFiles?.length === 0) {
    return (
      <div className="bg-surface border border-border rounded-2xl p-8 text-center">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="Clock" size={24} className="text-muted-foreground" />
        </div>
        <h3 className="font-semibold text-foreground mb-2">No Recent Files</h3>
        <p className="text-muted-foreground text-sm">
          Your recently edited PDFs will appear here for quick access
        </p>
      </div>
    );
  }

  return (
    <div className="bg-surface border border-border rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-semibold text-foreground">Recent Files</h3>
        <Button
          variant="ghost"
          size="sm"
          iconName="MoreHorizontal"
          className="text-muted-foreground hover:text-foreground"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {recentFiles?.map((file) => (
          <div
            key={file?.id}
            onClick={() => handleFileClick(file)}
            className="group relative bg-background border border-border rounded-lg p-4 hover:border-primary/50 hover:shadow-floating transition-all duration-300 cursor-pointer"
          >
            {/* Thumbnail */}
            <div className="relative mb-3 overflow-hidden rounded-lg bg-muted">
              <div className="aspect-[3/4] w-full">
                <img
                  src={file?.thumbnail}
                  alt={`${file?.name} thumbnail`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = '/assets/images/no_image.png';
                  }}
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              {/* Delete Button */}
              <button
                onClick={(e) => handleDeleteFile(e, file?.id)}
                className="absolute top-2 right-2 w-6 h-6 bg-background/80 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-error hover:text-error-foreground"
                aria-label="Delete file"
              >
                <Icon name="Trash2" size={12} />
              </button>
            </div>

            {/* File Info */}
            <div className="space-y-2">
              <h4 className="font-medium text-foreground text-sm truncate" title={file?.name}>
                {file?.name}
              </h4>
              
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>{file?.pages} pages</span>
                <span>{file?.size}</span>
              </div>
              
              <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                <Icon name="Clock" size={12} />
                <span>{file?.lastModified}</span>
              </div>
            </div>

            {/* Hover Actions */}
            <div className="absolute inset-x-4 bottom-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="flex items-center justify-between">
                <Button
                  variant="ghost"
                  size="xs"
                  iconName="Edit3"
                  iconPosition="left"
                  className="text-xs"
                >
                  Edit
                </Button>
                <Button
                  variant="ghost"
                  size="xs"
                  iconName="Download"
                  className="text-xs"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border text-center">
        <Button
          variant="ghost"
          size="sm"
          iconName="Archive"
          iconPosition="left"
          className="text-muted-foreground hover:text-foreground"
        >
          View All Files
        </Button>
      </div>
    </div>
  );
};

export default RecentFiles;