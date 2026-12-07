import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { Layout } from './components/layout/Layout';
import { ScrollToTop } from './components/common/ScrollToTop';
import { WelcomeLoader } from './components/common/WelcomeLoader';
import { Home } from './pages/Home';
import { OurStory } from './pages/OurStory';
import { Bakery } from './pages/Bakery';
import { Collections } from './pages/Collections';
import { Occasions } from './pages/Occasions';
import { OurStandard } from './pages/OurStandard';

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <WelcomeLoader />
        <ScrollToTop />
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/our-story" element={<OurStory />} />
            <Route path="/bakery" element={<Bakery />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/occasions" element={<Occasions />} />
            <Route path="/our-standard" element={<OurStandard />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </LanguageProvider>
  );
};

export default App;
