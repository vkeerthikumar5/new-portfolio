import React from 'react';
import { ReactLenis } from 'lenis/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackgroundCanvas from './components/canvas/BackgroundCanvas';

const App = () => {
  return (
    <ReactLenis root options={{ lerp: 0.05, duration: 1.5, smoothTouch: false }}>
      <div style={{ position: 'relative', zIndex: 0 }}>
        {/* Dynamic 3D canvas spanning entire app */}
        <BackgroundCanvas />
        
        <Navbar />
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </ReactLenis>
  );
};

export default App;
