import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const HeaderNavigation = ({ 
  isEditingMode = false, 
  onEditingModeToggle = () => {},
  className = '' 
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMinimalMode, setIsMinimalMode] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navigationItems = [
    {
      label: 'PDF Editor',
      path: '/file-upload-interface',
      icon: 'FileText',
      tooltip: 'Start editing PDFs'
    },
    {
      label: 'Pricing',
      path: '/pricing-page',
      icon: 'CreditCard',
      tooltip: 'View pricing plans'
    },
    {
      label: 'Contact',
      path: '/contact-page',
      icon: 'MessageCircle',
      tooltip: 'Get in touch'
    },
    {
      label: 'Privacy',
      path: '/privacy-policy',
      icon: 'Shield',
      tooltip: 'Privacy policy'
    }
  ];

  useEffect(() => {
    setIsMinimalMode(location?.pathname === '/pdf-editor-workspace');
  }, [location?.pathname]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  const handleLogoClick = () => {
    navigate('/landing-page');
    setIsMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const isActivePath = (path) => {
    if (path === '/file-upload-interface' && location?.pathname === '/pdf-editor-workspace') {
      return true;
    }
    return location?.pathname === path;
  };

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 bg-background border-b border-border z-100 transition-all duration-300 ${
          isMinimalMode ? 'shadow-none' : 'shadow-subtle'
        } ${className}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <button
                onClick={handleLogoClick}
                className="flex items-center space-x-2 text-foreground hover:text-primary transition-smooth focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 rounded-lg p-1"
                aria-label="OnimixPDF Home"
              >
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <Icon name="FileText" size={20} color="white" />
                </div>
                <span className={`font-semibold text-xl transition-all duration-300 ${
                  isMinimalMode ? 'text-muted-foreground' : 'text-foreground'
                }`}>
                  OnimixPDF
                </span>
              </button>
            </div>

            {/* Desktop Navigation */}
            <nav className={`hidden md:flex items-center space-x-1 transition-all duration-300 ${
              isMinimalMode ? 'opacity-60' : 'opacity-100'
            }`}>
              {navigationItems?.map((item) => (
                <button
                  key={item?.path}
                  onClick={() => handleNavigation(item?.path)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-smooth min-h-44 min-w-44 ${
                    isActivePath(item?.path)
                      ? 'bg-primary text-primary-foreground shadow-subtle'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                  title={item?.tooltip}
                  aria-label={item?.tooltip}
                >
                  <Icon name={item?.icon} size={16} />
                  <span>{item?.label}</span>
                </button>
              ))}
            </nav>

            {/* Editing Mode Toggle (Desktop) */}
            {isMinimalMode && (
              <div className="hidden md:flex items-center">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onEditingModeToggle}
                  iconName="Menu"
                  iconPosition="left"
                  className="text-muted-foreground hover:text-foreground"
                >
                  Menu
                </Button>
              </div>
            )}

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleMobileMenu}
                iconName={isMobileMenuOpen ? "X" : "Menu"}
                aria-label="Toggle navigation menu"
                className="text-muted-foreground hover:text-foreground"
              />
            </div>
          </div>
        </div>
      </header>
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-200 md:hidden">
          <div className="fixed inset-0 bg-background/80 backdrop-blur-sm" onClick={toggleMobileMenu} />
          <div className="fixed top-16 left-0 right-0 bg-background border-b border-border shadow-floating">
            <nav className="px-4 py-6 space-y-2">
              {navigationItems?.map((item) => (
                <button
                  key={item?.path}
                  onClick={() => handleNavigation(item?.path)}
                  className={`flex items-center space-x-3 w-full px-4 py-3 rounded-lg text-left transition-smooth min-h-44 ${
                    isActivePath(item?.path)
                      ? 'bg-primary text-primary-foreground shadow-subtle'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon name={item?.icon} size={20} />
                  <div>
                    <div className="font-medium">{item?.label}</div>
                    <div className="text-xs opacity-75">{item?.tooltip}</div>
                  </div>
                </button>
              ))}
            </nav>
          </div>
        </div>
      )}
      {/* Spacer for fixed header */}
      <div className="h-16" />
    </>
  );
};

export default HeaderNavigation;