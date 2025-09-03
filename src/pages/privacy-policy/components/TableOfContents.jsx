import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const TableOfContents = ({ sections, activeSection, onSectionClick, isMobile = false }) => {
  const [isOpen, setIsOpen] = useState(!isMobile);

  useEffect(() => {
    setIsOpen(!isMobile);
  }, [isMobile]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* Mobile Toggle Button */}
      {isMobile && (
        <button
          onClick={toggleMenu}
          className="fixed top-20 right-4 z-50 bg-primary text-primary-foreground p-3 rounded-full shadow-floating lg:hidden"
          aria-label="Toggle table of contents"
        >
          <Icon name={isOpen ? "X" : "Menu"} size={20} />
        </button>
      )}
      {/* Table of Contents */}
      <div className={`${
        isMobile 
          ? `fixed top-16 right-0 h-full bg-background border-l border-border shadow-floating z-40 transform transition-transform duration-300 ${
              isOpen ? 'translate-x-0' : 'translate-x-full'
            }`
          : 'sticky top-20 h-fit'
      } w-80 p-6`}>
        <div className="space-y-4">
          <h3 className="font-semibold text-lg text-foreground flex items-center space-x-2">
            <Icon name="List" size={20} className="text-primary" />
            <span>Table of Contents</span>
          </h3>
          
          <nav className="space-y-2">
            {sections?.map((section, index) => (
              <button
                key={section?.id}
                onClick={() => {
                  onSectionClick(section?.id);
                  if (isMobile) setIsOpen(false);
                }}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-smooth ${
                  activeSection === section?.id
                    ? 'bg-primary text-primary-foreground shadow-subtle'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <div className="flex items-start space-x-2">
                  <span className="text-xs font-mono mt-0.5 opacity-60">
                    {String(index + 1)?.padStart(2, '0')}
                  </span>
                  <span className="flex-1">{section?.title}</span>
                </div>
              </button>
            ))}
          </nav>

          <div className="pt-4 border-t border-border">
            <div className="text-xs text-muted-foreground space-y-1">
              <p>Last updated: January 15, 2025</p>
              <p>Version: 2.1</p>
            </div>
          </div>
        </div>
      </div>
      {/* Mobile Overlay */}
      {isMobile && isOpen && (
        <div 
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default TableOfContents;