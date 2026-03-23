import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="hero-section" style={{ position: 'relative', width: '100%', zIndex: 10 }}>
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        style={{ maxWidth: '800px', width: '100%', padding: '0 1.5rem' }}
      >
        <h1 className="hero-heading">
          Hi, I'm <span style={{ color: 'var(--accent)' }}>Keerthi Kumar</span>
        </h1>
        <p className="hero-p">
          Aspiring IT professional and Full Stack Developer. I develop robust software applications and intuitive User Interfaces.
        </p>

        <div className="hero-buttons" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <a href="#projects" className="btn-primary">View Work</a>
          <a href="#contact" className="btn-secondary">Contact Me</a>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute',
        bottom: '2rem',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.5rem'
      }}>
        <motion.div
          animate={{
            y: [0, 10, 0]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            repeatType: "loop"
          }}
          style={{
            width: '24px',
            height: '40px',
            borderRadius: '12px',
            border: '2px solid #aaa6c3',
            display: 'flex',
            justifyContent: 'center',
            paddingTop: '6px'
          }}
        >
          <div style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            backgroundColor: '#aaa6c3'
          }} />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
