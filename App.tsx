
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { PropertiesPage } from './pages/PropertiesPage';
import { PropertyDetailPage } from './pages/PropertyDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ContactPage } from './pages/ContactPage';

// Mock simple router for SPA behavior
type ViewState = {
  page: string;
  params?: any;
};

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>({ page: 'home' });

  // Scroll to top on navigation
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  const handleNavigate = (page: string, params?: any) => {
    setView({ page, params });
  };

  const renderView = () => {
    switch (view.page) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'properties':
        return <PropertiesPage onNavigate={handleNavigate} />;
      case 'property-detail':
        return <PropertyDetailPage propertyId={view.params?.propertyId} />;
      case 'about':
        return <AboutPage />;
      case 'services':
        return <ServicesPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <Layout activePage={view.page} onNavigate={handleNavigate}>
      {renderView()}
    </Layout>
  );
};

export default App;
