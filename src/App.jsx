import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import './styles/sections.css';

import ProgressBar from './components/ProgressBar';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Quote from './components/Quote';
import Timeline from './components/Timeline';
import Instruments from './components/Instruments';
import StackedPanels from './components/StackedPanels';
import Members from './components/Members';
import Discography from './components/Discography';
import Legacy from './components/Legacy';
import Footer from './components/Footer';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Refresh ScrollTrigger after all content loads
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 100);
    
    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <>
      <ProgressBar />
      <Navigation />
      <main>
        <Hero />
        <Quote />
        <Timeline />
        <Instruments />
        <StackedPanels />
        <Members />
        <Discography />
        <Legacy />
      </main>
      <Footer />
    </>
  );
}

export default App;
