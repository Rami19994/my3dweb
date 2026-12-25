import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { PortfolioProvider, useSiteContent } from './context/PortfolioContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Packages from './components/Packages';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Canvas3D from './components/Canvas3D';
import AdminDashboard from './admin/AdminDashboard';

function PublicPortfolio() {
  const { settings, lang, dir } = useSiteContent();
  const { pageTitle } = settings.site;

  useEffect(() => {
    document.title = pageTitle || 'cosmos4tec';
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [pageTitle, lang, dir]);

  return (
    <>
      <Canvas3D />
      <div className="app-container" dir={dir} style={{ position: 'relative', zIndex: 10 }}>
        <Navbar />
        <main>
          <Hero />
          <Skills />
          <Projects />
          <Packages />
          <Testimonials />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}

function App() {
  return (
    <PortfolioProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PublicPortfolio />} />
          <Route path="/admin/*" element={<AdminDashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </PortfolioProvider>
  );
}

export default App;
