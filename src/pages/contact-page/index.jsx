import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import HeaderNavigation from '../../components/ui/HeaderNavigation';
import ContactForm from './components/ContactForm';
import ContactMethods from './components/ContactMethods';
import FAQSection from './components/FAQSection';
import SupportResources from './components/SupportResources';

const ContactPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleFormSubmit = (formData) => {
    console.log('Contact form submitted:', formData);
    // In a real application, this would send the form data to a backend service
  };

  return (
    <>
      <Helmet>
        <title>Contact Us - OnimixPDF | Privacy-First PDF Editor Support</title>
        <meta 
          name="description" 
          content="Get support for OnimixPDF, the privacy-first browser-based PDF editor. Contact our team for technical help, privacy questions, or general inquiries. Fast response times guaranteed." 
        />
        <meta name="keywords" content="OnimixPDF support, PDF editor help, contact support, privacy-first PDF, technical assistance" />
        <meta property="og:title" content="Contact Us - OnimixPDF Support" />
        <meta property="og:description" content="Get help with OnimixPDF, the secure browser-based PDF editor. Multiple contact methods available with fast response times." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://onimixpdf.com/contact-page" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <HeaderNavigation />
        
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Page Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Contact Us
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We're here to help you get the most out of OnimixPDF. Whether you have questions about features, 
              need technical support, or want to share feedback, we'd love to hear from you.
            </p>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Contact Form */}
            <div>
              <ContactForm onSubmit={handleFormSubmit} />
            </div>

            {/* Contact Methods */}
            <div>
              <ContactMethods />
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mb-16">
            <FAQSection />
          </div>

          {/* Support Resources */}
          <div>
            <SupportResources />
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-surface border-t border-border mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                © {new Date()?.getFullYear()} OnimixPDF. All rights reserved. 
                Your privacy is our priority - all PDF processing happens locally in your browser.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
};

export default ContactPage;