import React from 'react';
import Icon from '../../../components/AppIcon';


const UploadMethods = ({ onMethodSelect }) => {
  const uploadMethods = [
    {
      id: 'single-pdf',
      title: 'Single PDF',
      description: 'Edit one PDF document',
      icon: 'FileText',
      color: 'primary',
      accept: '.pdf',
      multiple: false
    },
    {
      id: 'multiple-pdf',
      title: 'Multiple PDFs',
      description: 'Merge multiple PDFs into one',
      icon: 'Files',
      color: 'accent',
      accept: '.pdf',
      multiple: true
    },
    {
      id: 'images-to-pdf',
      title: 'Images to PDF',
      description: 'Convert images to PDF format',
      icon: 'Image',
      color: 'success',
      accept: 'image/*',
      multiple: true
    }
  ];

  const handleMethodClick = (method) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = method?.accept;
    input.multiple = method?.multiple;
    
    input.onchange = (e) => {
      const files = Array.from(e?.target?.files);
      if (files?.length > 0) {
        onMethodSelect(method?.id, files);
      }
    };
    
    input?.click();
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {uploadMethods?.map((method) => (
        <button
          key={method?.id}
          onClick={() => handleMethodClick(method)}
          className="group p-6 bg-background border border-border rounded-2xl hover:border-primary/50 hover:shadow-floating transition-all duration-300 text-left"
        >
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-all duration-300 ${
            method?.color === 'primary' ? 'bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground' :
            method?.color === 'accent' ? 'bg-accent/10 text-accent group-hover:bg-accent group-hover:text-accent-foreground' :
            'bg-success/10 text-success group-hover:bg-success group-hover:text-success-foreground'
          }`}>
            <Icon name={method?.icon} size={24} />
          </div>
          
          <h3 className="font-semibold text-foreground mb-2 group-hover:text-primary transition-smooth">
            {method?.title}
          </h3>
          
          <p className="text-sm text-muted-foreground leading-relaxed">
            {method?.description}
          </p>
          
          <div className="mt-4 flex items-center text-xs text-muted-foreground group-hover:text-primary transition-smooth">
            <span>Click to select files</span>
            <Icon name="ArrowRight" size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </div>
        </button>
      ))}
    </div>
  );
};

export default UploadMethods;