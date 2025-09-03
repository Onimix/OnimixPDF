import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import HeaderNavigation from '../../components/ui/HeaderNavigation';
import TableOfContents from './components/TableOfContents';
import PolicySection from './components/PolicySection';
import SearchBar from './components/SearchBar';
import TrustIndicators from './components/TrustIndicators';
import ContactSection from './components/ContactSection';
import Icon from '../../components/AppIcon';

const PrivacyPolicy = () => {
  const [activeSection, setActiveSection] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [isMobile, setIsMobile] = useState(false);

  const policyData = [
    {
      id: "overview",
      title: "Privacy Overview",
      subtitle: "Our commitment to protecting your privacy and data",
      icon: "Shield",
      content: [
        `OnimixPDF is built with privacy as our core principle. Unlike traditional PDF editors that require uploading your documents to remote servers, our application processes everything locally in your browser. This means your sensitive documents never leave your device, ensuring complete privacy and security.`,
        `We believe that privacy is a fundamental right, not a privilege. That's why we've designed our entire application architecture around the principle of zero data collection and client-side processing.`,
        {
          heading: "Key Privacy Principles",
          text: [
            "No document uploads to servers - all processing happens in your browser",
            "Zero personal data collection - we don't track, store, or analyze user behavior",
            "Complete transparency - our privacy practices are clearly documented",
            "User control - you maintain full control over your documents and data",
            "Security by design - built-in security measures protect your information"
          ]
        }
      ],
      highlight: "Your documents never leave your device. All PDF processing happens locally in your browser with zero server uploads."
    },
    {
      id: "data-collection",
      title: "Data Collection",
      subtitle: "What information we collect (spoiler: almost nothing)",
      icon: "Database",
      content: [
        `OnimixPDF follows a strict zero data collection policy. We do not collect, store, or process any personal information or document content on our servers.`,
        {
          heading: "Information We DO NOT Collect",
          text: [
            "Personal identification information (names, emails, addresses)",
            "Document content or metadata from your PDF files",
            "User behavior tracking or analytics data",
            "IP addresses or location information",
            "Browser fingerprinting or device identification",
            "Cookies for tracking purposes"
          ]
        },
        {
          heading: "Technical Information We May Collect",
          text: [
            "Basic error logs for application debugging (anonymized)",
            "Performance metrics to improve application speed (no personal data)",
            "Feature usage statistics (aggregated and anonymous)"
          ]
        },
        `Any technical information collected is completely anonymous, cannot be linked to individual users, and is used solely for improving application performance and stability.`
      ]
    },
    {
      id: "processing",
      title: "Data Processing",
      subtitle: "How your documents are processed",
      icon: "Cpu",
      content: [
        `All PDF processing in OnimixPDF happens entirely within your web browser using client-side JavaScript libraries. Your documents are never transmitted to our servers or any third-party services.`,
        {
          heading: "Client-Side Processing",
          text: [
            "PDF rendering using PDF.js library (Mozilla's open-source PDF renderer)",
            "Document editing using pdf-lib (client-side PDF manipulation)",
            "OCR processing using Tesseract.js (runs entirely in browser)",
            "Image processing using HTML5 Canvas API",
            "File compression using browser-native compression algorithms"
          ]
        },
        {
          heading: "Local Storage",
          text: [
            "Temporary files stored in browser memory during editing",
            "Auto-save drafts stored in browser's IndexedDB (local to your device)",
            "User preferences stored in browser\'s localStorage",
            "No data synchronized across devices or stored on servers"
          ]
        },
        `When you close your browser or clear your browser data, all traces of your documents and editing sessions are permanently removed.`
      ],
      highlight: "All processing happens in your browser. We never see, store, or have access to your documents."
    },
    {
      id: "storage",
      title: "Data Storage",
      subtitle: "Where and how data is stored",
      icon: "HardDrive",
      content: [
        `OnimixPDF uses only local browser storage mechanisms. No data is stored on remote servers or cloud services.`,
        {
          heading: "Browser Storage Types Used",
          text: [
            "IndexedDB: For auto-save drafts and editing history (local only)",
            "localStorage: For user preferences and application settings",
            "sessionStorage: For temporary data during active editing sessions",
            "Memory: For active document processing and rendering"
          ]
        },
        {
          heading: "Data Retention",
          text: [
            "Auto-save drafts: Retained until manually deleted or browser data cleared",
            "User preferences: Retained until manually reset or browser data cleared",
            "Session data: Automatically cleared when browser tab is closed",
            "Processed documents: Never stored beyond active editing session"
          ]
        },
        `You have complete control over all stored data and can clear it at any time through your browser settings or our application's clear data feature.`
      ]
    },
    {
      id: "sharing",
      title: "Data Sharing",
      subtitle: "Who we share your data with (nobody)",
      icon: "Users",
      content: [
        `OnimixPDF does not share any user data with third parties because we don't collect user data in the first place. Your documents and information remain completely private.`,
        {
          heading: "No Third-Party Sharing",
          text: [
            "No data shared with analytics services",
            "No data shared with advertising networks",
            "No data shared with marketing platforms",
            "No data shared with social media platforms",
            "No data sold to data brokers or other companies"
          ]
        },
        {
          heading: "Service Providers",
          text: [
            "CDN services for application delivery (no user data transmitted)",
            "Hosting providers for static application files (no user data stored)",
            "Domain and SSL certificate providers (standard web infrastructure)"
          ]
        },
        `The only data that leaves your device is the application code itself when you first load OnimixPDF. Your documents and personal information never leave your browser.`
      ]
    },
    {
      id: "rights",
      title: "Your Rights",
      subtitle: "Your privacy rights and how to exercise them",
      icon: "Scale",
      content: [
        `Even though we don't collect personal data, we want you to understand your privacy rights and how they apply to OnimixPDF.`,
        {
          heading: "Under GDPR (EU Users)",
          text: [
            "Right to access: Request information about data processing (not applicable as we don't collect data)","Right to rectification: Correct inaccurate data (not applicable)","Right to erasure: Request data deletion (you can clear browser data anytime)","Right to portability: Export your data (documents remain on your device)","Right to object: Object to data processing (not applicable)"
          ]
        },
        {
          heading: "Under CCPA (California Users)",
          text: [
            "Right to know: What personal information is collected (none)","Right to delete: Request deletion of personal information (not applicable)","Right to opt-out: Opt-out of data sales (we don't sell data)",
            "Right to non-discrimination: Equal service regardless of privacy choices"
          ]
        },
        `Since we don't collect personal data, most traditional privacy rights are not applicable, but you maintain complete control over any local data through your browser settings.`
      ]
    },
    {
      id: "security",
      title: "Security Measures",
      subtitle: "How we protect your information",
      icon: "Lock",
      content: [
        `OnimixPDF implements multiple layers of security to protect your documents and ensure your privacy, even though processing happens locally.`,
        {
          heading: "Technical Security Measures",
          text: [
            "HTTPS encryption for all application delivery",
            "Content Security Policy (CSP) headers to prevent XSS attacks",
            "Subresource Integrity (SRI) for third-party libraries",
            "Regular security audits of client-side code",
            "Secure coding practices and vulnerability testing"
          ]
        },
        {
          heading: "Browser Security Features",
          text: [
            "Same-origin policy prevents unauthorized access to your data",
            "Sandboxed execution environment for document processing",
            "Memory isolation between browser tabs and applications",
            "Automatic cleanup of temporary data when tabs are closed"
          ]
        },
        {
          heading: "User Security Best Practices",
          text: [
            "Use updated browsers with latest security patches",
            "Enable browser security features and warnings",
            "Clear browser data regularly for sensitive documents",
            "Use private/incognito browsing for extra privacy"
          ]
        }
      ],
      highlight: "Your documents are protected by browser security features and never transmitted over the internet."
    },
    {
      id: "cookies",
      title: "Cookies & Tracking",
      subtitle: "Our minimal use of cookies and tracking",
      icon: "Cookie",
      content: [
        `OnimixPDF uses minimal cookies and does not engage in user tracking or behavioral analytics.`,
        {
          heading: "Essential Cookies Only",
          text: [
            "Session cookies for application functionality (automatically deleted)",
            "Preference cookies for user settings (optional, can be disabled)",
            "Security cookies for CSRF protection",
            "No advertising or tracking cookies"
          ]
        },
        {
          heading: "No Tracking Technologies",
          text: [
            "No Google Analytics or similar tracking services",
            "No social media tracking pixels",
            "No advertising network integrations",
            "No cross-site tracking or fingerprinting",
            "No behavioral analytics or user profiling"
          ]
        },
        `You can disable all non-essential cookies through your browser settings without affecting core PDF editing functionality.`
      ]
    },
    {
      id: "updates",
      title: "Policy Updates",
      subtitle: "How we handle privacy policy changes",
      icon: "RefreshCw",
      content: [
        `We may update this privacy policy from time to time to reflect changes in our practices, legal requirements, or application features.`,
        {
          heading: "Notification of Changes",
          text: [
            "Prominent notice on our website for significant changes",
            "Email notification if we have your contact information (rare)",
            "Version history maintained for transparency",
            "30-day notice period for major policy changes"
          ]
        },
        {
          heading: "Types of Updates",
          text: [
            "Clarifications to existing practices",
            "New features that affect privacy",
            "Legal requirement changes",
            "Security enhancement notifications"
          ]
        },
        `We are committed to maintaining our core privacy principles: zero data collection and client-side processing. Any updates will strengthen, not weaken, your privacy protections.`
      ]
    }
  ];

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = policyData?.map(section => section?.id);
      const scrollPosition = window.scrollY + 100;

      for (let i = sections?.length - 1; i >= 0; i--) {
        const element = document.getElementById(sections?.[i]);
        if (element && element?.offsetTop <= scrollPosition) {
          setActiveSection(sections?.[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (searchTerm) => {
    if (!searchTerm?.trim()) {
      setSearchResults([]);
      return;
    }

    const results = [];
    const term = searchTerm?.toLowerCase();

    policyData?.forEach(section => {
      const titleMatch = section?.title?.toLowerCase()?.includes(term);
      const subtitleMatch = section?.subtitle?.toLowerCase()?.includes(term);
      
      section?.content?.forEach(paragraph => {
        const text = typeof paragraph === 'string' ? paragraph : paragraph?.text ? (Array.isArray(paragraph?.text) ? paragraph?.text?.join(' ') : paragraph?.text) :
                    paragraph?.heading || '';
        
        if (text?.toLowerCase()?.includes(term) || titleMatch || subtitleMatch) {
          const contextStart = Math.max(0, text?.toLowerCase()?.indexOf(term) - 50);
          const contextEnd = Math.min(text?.length, contextStart + 150);
          
          results?.push({
            sectionId: section?.id,
            sectionTitle: section?.title,
            context: text?.substring(contextStart, contextEnd)
          });
        }
      });
    });

    setSearchResults(results?.slice(0, 10));
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <Helmet>
        <title>Privacy Policy - OnimixPDF</title>
        <meta name="description" content="Learn about OnimixPDF's privacy-first approach. We process PDFs locally in your browser with zero data collection and no server uploads." />
        <meta name="keywords" content="privacy policy, PDF editor privacy, client-side processing, zero data collection, GDPR compliant" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <HeaderNavigation />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="p-3 bg-primary/10 rounded-xl">
                <Icon name="Shield" size={32} className="text-primary" />
              </div>
              <h1 className="text-4xl font-bold text-foreground">Privacy Policy</h1>
            </div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Your privacy is our priority. Learn how OnimixPDF protects your documents 
              with client-side processing and zero data collection.
            </p>
            <div className="flex items-center justify-center space-x-4 mt-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <Icon name="Calendar" size={16} />
                <span>Last updated: January 15, 2025</span>
              </div>
              <div className="flex items-center space-x-1">
                <Icon name="Clock" size={16} />
                <span>5 min read</span>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <SearchBar 
              onSearch={handleSearch}
              searchResults={searchResults}
              onResultClick={scrollToSection}
            />
          </div>

          {/* Trust Indicators */}
          <TrustIndicators />

          {/* Main Content */}
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Table of Contents */}
            <div className="lg:w-80 flex-shrink-0">
              <TableOfContents
                sections={policyData}
                activeSection={activeSection}
                onSectionClick={scrollToSection}
                isMobile={isMobile}
              />
            </div>

            {/* Policy Content */}
            <div className="flex-1 max-w-4xl">
              <div className="space-y-8">
                {policyData?.map((section) => (
                  <PolicySection
                    key={section?.id}
                    section={section}
                    isActive={activeSection === section?.id}
                  />
                ))}
              </div>

              {/* Contact Section */}
              <ContactSection />

              {/* Footer */}
              <div className="mt-16 pt-8 border-t border-border text-center">
                <div className="space-y-4">
                  <div className="flex items-center justify-center space-x-2 text-muted-foreground">
                    <Icon name="Shield" size={20} className="text-success" />
                    <span className="font-medium">Privacy-First PDF Editor</span>
                  </div>
                  <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
                    OnimixPDF processes your documents entirely in your browser. 
                    No uploads, no tracking, no data collection. Your privacy is guaranteed.
                  </p>
                  <div className="text-xs text-muted-foreground">
                    © {new Date()?.getFullYear()} OnimixPDF. All rights reserved.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PrivacyPolicy;