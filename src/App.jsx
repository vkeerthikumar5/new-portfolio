import React, { useState } from 'react';
import { ReactLenis } from 'lenis/react';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackgroundCanvas from './components/canvas/BackgroundCanvas';
import Preloader from './components/Preloader';

const App = () => {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <Preloader onLoaded={() => setLoading(false)} />}
      </AnimatePresence>

      <ReactLenis root options={{ lerp: 0.05, smoothTouch: false }}>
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
    </>
  );
};

export default App;
