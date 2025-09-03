import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';

const FAQSection = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedItems, setExpandedItems] = useState(new Set());

  const faqData = [
    {
      category: 'Privacy & Security',
      questions: [
        {
          id: 1,
          question: 'Is my PDF data secure when using OnimixPDF?',
          answer: `Yes, absolutely. OnimixPDF processes all documents entirely in your browser using client-side JavaScript. Your PDFs never leave your device or get uploaded to our servers. All editing, processing, and modifications happen locally on your computer, ensuring complete privacy and security of your sensitive documents.`
        },
        {
          id: 2,
          question: 'Do you store any of my document data?',
          answer: `No, we do not store any document data on our servers. The only data stored locally is temporary autosave drafts in your browser's IndexedDB, which you can clear at any time. These drafts are only accessible from your specific browser and device.`
        }
      ]
    },
    {
      category: 'Functionality',
      questions: [
        {
          id: 3,
          question: 'What PDF editing features are available?',
          answer: `OnimixPDF offers comprehensive editing tools including text overlay with font customization, annotations (highlight, underline, strikethrough), sticky notes, freehand drawing, shape insertion, image insertion with controls, page management (rotate, duplicate, delete), PDF merging and splitting, form filling, digital signatures, and OCR text recognition.`
        },
        {
          id: 4,
          question: 'Can I work offline with OnimixPDF?',answer: `Yes! OnimixPDF is built as a Progressive Web App (PWA) that supports offline functionality. Once loaded, you can continue editing PDFs even without an internet connection. Your work is automatically saved locally and will sync when you're back online.`
        },
        {
          id: 5,
          question: 'What file formats are supported?',
          answer: `OnimixPDF primarily works with PDF files for editing. For image insertion, we support PNG, JPG, and SVG formats. You can also convert images to PDF format. We're continuously working to expand format support based on user feedback.`
        }
      ]
    },
    {
      category: 'Technical',
      questions: [
        {
          id: 6,
          question: 'What browsers are supported?',
          answer: `OnimixPDF works best on modern browsers including Chrome 90+, Firefox 88+, Safari 14+, and Edge 90+. We recommend using the latest browser versions for optimal performance and security. Mobile browsers are also supported with responsive design.`
        },
        {
          id: 7,
          question: 'Why is processing slow for large PDF files?',answer: `Large PDF files require more processing power and memory. OnimixPDF uses Web Workers to handle heavy operations without freezing the interface, but processing time depends on your device's capabilities. We recommend closing other browser tabs and applications when working with very large files.`
        },
        {
          id: 8,
          question: 'How do I report bugs or request features?',
          answer: `You can report bugs or request features through our contact form above, selecting "Bug Report" or "Feature Request" as the subject. Please include your browser version, operating system, and detailed steps to reproduce any issues. We actively review all feedback and prioritize improvements based on user needs.`
        }
      ]
    }
  ];

  const toggleExpanded = (id) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded?.has(id)) {
      newExpanded?.delete(id);
    } else {
      newExpanded?.add(id);
    }
    setExpandedItems(newExpanded);
  };

  const filteredFAQ = faqData?.map(category => ({
    ...category,
    questions: category?.questions?.filter(
      q => 
        q?.question?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
        q?.answer?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
        category?.category?.toLowerCase()?.includes(searchTerm?.toLowerCase())
    )
  }))?.filter(category => category?.questions?.length > 0);

  return (
    <div className="bg-card border border-border rounded-2xl p-8">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-foreground mb-2">Frequently Asked Questions</h2>
        <p className="text-muted-foreground mb-4">
          Find quick answers to common questions about OnimixPDF functionality and privacy.
        </p>
        
        <Input
          type="search"
          placeholder="Search FAQ..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e?.target?.value)}
          className="max-w-md"
        />
      </div>
      {filteredFAQ?.length === 0 ? (
        <div className="text-center py-8">
          <Icon name="Search" size={48} className="text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No FAQ items match your search.</p>
        </div>
      ) : (
        <div className="space-y-8">
          {filteredFAQ?.map((category, categoryIndex) => (
            <div key={categoryIndex}>
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center space-x-2">
                <Icon name="HelpCircle" size={20} className="text-primary" />
                <span>{category?.category}</span>
              </h3>
              
              <div className="space-y-3">
                {category?.questions?.map((item) => (
                  <div key={item?.id} className="border border-border rounded-xl overflow-hidden">
                    <button
                      onClick={() => toggleExpanded(item?.id)}
                      className="w-full px-6 py-4 text-left hover:bg-muted/30 transition-smooth focus:outline-none focus:ring-2 focus:ring-ring focus:ring-inset"
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="font-medium text-foreground pr-4">{item?.question}</h4>
                        <Icon 
                          name={expandedItems?.has(item?.id) ? "ChevronUp" : "ChevronDown"} 
                          size={20} 
                          className="text-muted-foreground flex-shrink-0" 
                        />
                      </div>
                    </button>
                    
                    {expandedItems?.has(item?.id) && (
                      <div className="px-6 pb-4 border-t border-border bg-muted/20">
                        <p className="text-muted-foreground leading-relaxed pt-4">
                          {item?.answer}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
      <div className="mt-8 p-6 bg-primary/5 border border-primary/20 rounded-xl">
        <div className="flex items-start space-x-3">
          <Icon name="MessageCircle" size={20} className="text-primary mt-0.5" />
          <div>
            <h4 className="font-medium text-foreground mb-2">Still have questions?</h4>
            <p className="text-sm text-muted-foreground">
              Can't find what you're looking for? Use the contact form above or reach out to our support team directly. We're here to help!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQSection;