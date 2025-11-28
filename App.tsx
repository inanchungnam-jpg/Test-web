import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Features from './components/Features';
import Stats from './components/Stats';
import News from './components/News';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Hotline from './components/Hotline';

const App: React.FC = () => {
  return (
    <div className="font-sans text-gray-900 selection:bg-teal-200 selection:text-teal-900">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Stats />
        <Features />
        <News />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <Hotline />
    </div>
  );
};

export default App;