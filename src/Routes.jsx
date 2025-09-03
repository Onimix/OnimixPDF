import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import PrivacyPolicy from './pages/privacy-policy';
import LandingPage from './pages/landing-page';
import FileUploadInterface from './pages/file-upload-interface';
import PricingPage from './pages/pricing-page';
import ContactPage from './pages/contact-page';
import PdfEditorWorkspace from './pages/pdf-editor-workspace';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<ContactPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/landing-page" element={<LandingPage />} />
        <Route path="/file-upload-interface" element={<FileUploadInterface />} />
        <Route path="/pricing-page" element={<PricingPage />} />
        <Route path="/contact-page" element={<ContactPage />} />
        <Route path="/pdf-editor-workspace" element={<PdfEditorWorkspace />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
