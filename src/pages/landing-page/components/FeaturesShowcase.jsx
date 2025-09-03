import React from 'react';
import Icon from '../../../components/AppIcon';

const FeaturesShowcase = () => {
  const features = [
    {
      id: 1,
      icon: "Type",
      title: "Text Editing",
      description: "Add, edit, and format text with full font customization including size, style, color, and alignment options.",
      color: "primary"
    },
    {
      id: 2,
      icon: "Highlighter",
      title: "Annotations",
      description: "Highlight, underline, strikethrough text, add sticky notes, and draw freehand annotations.",
      color: "accent"
    },
    {
      id: 3,
      icon: "Image",
      title: "Image Insertion",
      description: "Insert PNG, JPG, and SVG images with resize, rotate, and opacity controls for perfect placement.",
      color: "success"
    },
    {
      id: 4,
      icon: "PenTool",
      title: "Digital Signatures",
      description: "Type, draw, or upload signatures with flattening options for legally binding documents.",
      color: "warning"
    },
    {
      id: 5,
      icon: "Merge",
      title: "Merge & Split",
      description: "Combine multiple PDFs or split documents by page ranges with intuitive drag-and-drop ordering.",
      color: "secondary"
    },
    {
      id: 6,
      icon: "RotateCw",
      title: "Page Management",
      description: "Rotate, duplicate, delete, and reorder pages with thumbnail sidebar for easy navigation.",
      color: "accent"
    },
    {
      id: 7,
      icon: "FormInput",
      title: "Form Filling",
      description: "Fill existing PDF forms with text, checkboxes, and dropdown selections seamlessly.",
      color: "primary"
    },
    {
      id: 8,
      icon: "Lock",
      title: "Password Protection",
      description: "Add password protection to PDFs or unlock existing password-protected documents securely.",
      color: "error"
    },
    {
      id: 9,
      icon: "Compress",
      title: "PDF Compression",
      description: "Optimize file sizes with image quality controls while maintaining document integrity.",
      color: "success"
    }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      primary: "bg-primary/10 text-primary border-primary/20",
      accent: "bg-accent/10 text-accent border-accent/20",
      success: "bg-success/10 text-success border-success/20",
      warning: "bg-warning/10 text-warning border-warning/20",
      secondary: "bg-secondary/10 text-secondary border-secondary/20",
      error: "bg-error/10 text-error border-error/20"
    };
    return colorMap?.[color] || colorMap?.primary;
  };

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
            <Icon name="Sparkles" size={16} />
            <span>Powerful Features</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Everything You Need to
            <span className="block text-primary">Edit PDFs Professionally</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            From basic text editing to advanced digital signatures, OnimixPDF provides all the tools you need for comprehensive PDF editing - all while keeping your documents completely private.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features?.map((feature) => (
            <div
              key={feature?.id}
              className="group bg-surface border border-border rounded-2xl p-6 hover:shadow-floating transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${getColorClasses(feature?.color)}`}>
                <Icon name={feature?.icon} size={24} />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                {feature?.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature?.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-surface border border-border rounded-2xl p-8 max-w-4xl mx-auto">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Icon name="Zap" size={20} className="text-primary" />
              <span className="text-primary font-medium">Ready to get started?</span>
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Start editing your PDFs in seconds
            </h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              No registration required. No file uploads. No privacy concerns. Just drag, drop, and start editing your PDFs with complete confidence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="flex items-center space-x-2 text-success">
                <Icon name="Check" size={16} />
                <span className="text-sm font-medium">Free to use</span>
              </div>
              <div className="flex items-center space-x-2 text-success">
                <Icon name="Check" size={16} />
                <span className="text-sm font-medium">No account needed</span>
              </div>
              <div className="flex items-center space-x-2 text-success">
                <Icon name="Check" size={16} />
                <span className="text-sm font-medium">Works offline</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesShowcase;