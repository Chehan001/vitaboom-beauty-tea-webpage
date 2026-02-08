import React from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductOverview from './components/ProductOverview';
import Gallery from './components/Gallery';
import Features from './components/Features';
import Ingredients from './components/Ingredients';
import CTA from './components/CTA';
import Footer from './components/Footer';

function App() {
  React.useEffect(() => {
    // Smooth scrolling for navigation links
    const handleClick = (e) => {
      const href = e.target.getAttribute('href');
      if (href && href.startsWith('#')) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return (
    <div className="App">
      <Header />
      <Hero />
      <ProductOverview />
      <Gallery />
      <Features />
      <Ingredients />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;
