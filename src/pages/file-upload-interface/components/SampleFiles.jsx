import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SampleFiles = ({ onSampleSelect }) => {
  const sampleFiles = [
    {
      id: 'sample-1',
      name: 'Business Contract Template',
      description: 'A comprehensive business contract with multiple pages and form fields',
      size: '1.2 MB',
      pages: 12,
      features: ['Form Fields', 'Multiple Pages', 'Text Editing'],
      downloadUrl: '/samples/business-contract.pdf',
      thumbnail: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=200&h=280&fit=crop&crop=top'
    },
    {
      id: 'sample-2',
      name: 'Marketing Brochure',
      description: 'Colorful marketing material with images and graphics',
      size: '3.8 MB',
      pages: 6,
      features: ['Images', 'Graphics', 'Annotations'],
      downloadUrl: '/samples/marketing-brochure.pdf',
      thumbnail: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?w=200&h=280&fit=crop&crop=top'
    },
    {
      id: 'sample-3',
      name: 'Technical Manual',
      description: 'Detailed technical documentation with diagrams',
      size: '2.1 MB',
      pages: 28,
      features: ['Diagrams', 'Tables', 'Bookmarks'],
      downloadUrl: '/samples/technical-manual.pdf',
      thumbnail: 'https://images.pixabay.com/photo/2016/12/02/02/10/idea-1876659_1280.jpg?w=200&h=280&fit=crop&crop=top'
    }
  ];

  const handleSampleDownload = async (sample) => {
    try {
      // Simulate PDF download and processing
      const response = await fetch(sample?.downloadUrl);
      if (response?.ok) {
        onSampleSelect(sample);
      }
    } catch (error) {
      console.error('Error downloading sample:', error);
    }
  };

  return (
    <div className="bg-surface border border-border rounded-2xl p-6">
      <div className="text-center mb-6">
        <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="Download" size={24} className="text-accent" />
        </div>
        <h3 className="font-semibold text-foreground mb-2">Try Sample PDFs</h3>
        <p className="text-muted-foreground text-sm">
          Test OnimixPDF features with our sample documents
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {sampleFiles?.map((sample) => (
          <div
            key={sample?.id}
            className="group bg-background border border-border rounded-lg p-4 hover:border-primary/50 hover:shadow-floating transition-all duration-300"
          >
            {/* Thumbnail */}
            <div className="relative mb-4 overflow-hidden rounded-lg bg-muted">
              <div className="aspect-[3/4] w-full">
                <img
                  src={sample?.thumbnail}
                  alt={`${sample?.name} preview`}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.src = '/assets/images/no_image.png';
                  }}
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              {/* Download Icon */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-floating">
                  <Icon name="Download" size={20} className="text-primary-foreground" />
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="space-y-3">
              <div>
                <h4 className="font-semibold text-foreground text-sm mb-1">
                  {sample?.name}
                </h4>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {sample?.description}
                </p>
              </div>

              {/* File Stats */}
              <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span className="flex items-center space-x-1">
                  <Icon name="FileText" size={12} />
                  <span>{sample?.pages} pages</span>
                </span>
                <span>{sample?.size}</span>
              </div>

              {/* Features */}
              <div className="flex flex-wrap gap-1">
                {sample?.features?.map((feature, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md"
                  >
                    {feature}
                  </span>
                ))}
              </div>

              {/* Download Button */}
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleSampleDownload(sample)}
                iconName="Download"
                iconPosition="left"
                fullWidth
                className="mt-3"
              >
                Try This Sample
              </Button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 pt-4 border-t border-border text-center">
        <p className="text-xs text-muted-foreground mb-3">
          Sample files are provided for demonstration purposes only
        </p>
        <Button
          variant="ghost"
          size="sm"
          iconName="ExternalLink"
          iconPosition="right"
          className="text-muted-foreground hover:text-foreground"
        >
          More Samples
        </Button>
      </div>
    </div>
  );
};

export default SampleFiles;