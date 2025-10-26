import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Philosophy from './components/Philosophy';
import ProductShowcase from './components/ProductShowcase';
import Craftsmanship from './components/Craftsmanship';
import SensoryExperience from './components/SensoryExperience';
import Collection from './components/Collection';
import Membership from './components/Membership';
import Footer from './components/Footer';
import AnimatedBackground from './components/AnimatedBackground';
import CustomCursor from './components/CustomCursor';
import useSmoothScroll from './hooks/useSmoothScroll';

function App() {
  useSmoothScroll();

  return (
    <div className="bg-eerie-black text-white font-serif">
      <CustomCursor />
      <AnimatedBackground />
      <Header />
      <main>
        <Hero />
        <Philosophy />
        <ProductShowcase />
        <Craftsmanship />
        <SensoryExperience />
        <Collection />
        <Membership />
      </main>
      <Footer />
    </div>
  );
}

export default App;
