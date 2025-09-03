import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "Is my data safe with OnimixPDF?",
      answer: `Absolutely! OnimixPDF processes all documents entirely in your browser using client-side technology. Your files never leave your device or get uploaded to our servers.\n\nThis means:\n• Complete privacy protection\n• No data collection or storage\n• Offline functionality\n• Zero risk of data breaches`
    },
    {
      question: "What's the difference between Free and Pro?",
      answer: `The Free tier includes all core PDF editing features with some limitations:\n• Basic text editing and annotations\n• Image insertion and manipulation\n• Page management (rotate, delete, reorder)\n• Standard export options\n\nPro tier adds:\n• Batch processing capabilities\n• Premium templates and stamps\n• Advanced compression options\n• Priority customer support\n• Enhanced export formats`
    },
    {
      question: "Can I cancel my Pro subscription anytime?",
      answer: `Yes, you can cancel your Pro subscription at any time with no penalties or fees. Your Pro features will remain active until the end of your current billing period.\n\nAfter cancellation:\n• You'll automatically revert to the Free tier\n• All your documents remain accessible\n• No data loss or restrictions\n• You can resubscribe anytime`
    },
    {
      question: "Do I need to install any software?",
      answer: `No installation required! OnimixPDF is a web-based application that runs entirely in your browser.\n\nSupported browsers:\n• Chrome, Firefox, Safari, Edge\n• Works on Windows, Mac, Linux\n• Mobile and tablet compatible\n• Progressive Web App (PWA) for offline use`
    },
    {
      question: "What file formats are supported?",
      answer: `OnimixPDF supports a wide range of formats:\n\nInput formats:\n• PDF documents (all versions)\n• Images: PNG, JPG, JPEG, SVG\n• Password-protected PDFs\n\nOutput formats:\n• PDF (with various compression levels)\n• Individual page exports as images\n• Flattened PDFs with embedded annotations`
    },
    {
      question: "Is there a file size limit?",
      answer: `File size limits depend on your browser's capabilities and available memory:\n\nFree tier:\n• Up to 50MB per document\n• Maximum 100 pages per document\n• Standard processing speed\n\nPro tier:\n• Up to 200MB per document\n• Unlimited pages\n• Optimized processing with Web Workers\n• Batch processing for multiple files`
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="bg-card border border-border rounded-2xl p-8">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-semibold text-foreground mb-2">Frequently Asked Questions</h3>
        <p className="text-muted-foreground">
          Everything you need to know about OnimixPDF pricing and features
        </p>
      </div>
      <div className="space-y-4">
        {faqs?.map((faq, index) => (
          <div key={index} className="border border-border rounded-xl overflow-hidden">
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-surface transition-colors min-h-[44px]"
            >
              <span className="font-medium text-foreground pr-4">{faq?.question}</span>
              <Icon 
                name={openIndex === index ? "ChevronUp" : "ChevronDown"} 
                size={20} 
                className="text-muted-foreground flex-shrink-0" 
              />
            </button>
            {openIndex === index && (
              <div className="px-6 pb-4 border-t border-border bg-surface/50">
                <div className="pt-4 text-muted-foreground whitespace-pre-line">
                  {faq?.answer}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQSection;