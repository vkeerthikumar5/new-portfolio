import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaHtml5, FaCss3Alt, FaJs, FaPython, FaGitAlt, FaReact } from 'react-icons/fa';
import { SiDjango } from 'react-icons/si';

const techIcons = [FaHtml5, FaCss3Alt, FaJs, FaReact, SiDjango, FaPython, FaGitAlt];

const Hero = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="hero-section" style={{ position: 'relative', width: '100%', zIndex: 10 }}>
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        style={{ maxWidth: '1200px', width: '100%', padding: '0 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap-reverse', gap: '2rem' }}
      >
        <div style={{ flex: '1 1 600px' }}>
          <h1 className="hero-heading">
            Hi, I'm <span className="hero-name" style={{ color: 'var(--accent)' }}>Keerthi Kumar</span>
          </h1>
          <p className="hero-p" style={{ textAlign: 'justify' }}>
            Aspiring IT professional and Full Stack Developer. I develop robust software applications and intuitive User Interfaces.
          </p>

          <div className="hero-buttons" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="#projects" className="btn-primary">View Work</a>
            <a href="#contact" className="btn-secondary">Contact Me</a>
          </div>
        </div>

        <div style={{ flex: '1 1 300px', display: 'flex', alignItems: 'center' }} className="hero-img-col">
          <div 
            className="hero-image-container"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Spinning Ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute',
                width: '100%',
                height: '100%',
                borderRadius: '50%',
                border: '1.5px dashed rgba(129, 140, 248, 0.3)',
                zIndex: 1,
                opacity: isHovered ? 1 : 0.4,
                scale: isHovered ? 1.05 : 1,
                transition: 'all 0.4s ease'
              }}
            >
              {techIcons.map((Icon, idx) => {
                const angle = (idx * 360) / techIcons.length;
                return (
                  <div
                    key={idx}
                    style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      width: '44px',
                      height: '44px',
                      margin: '-22px 0 0 -22px', // half width/height to center
                      transform: `rotate(${angle}deg) translate(200px) rotate(-${angle}deg)`, // 200px radius
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      background: 'var(--primary-bg)',
                      borderRadius: '50%',
                      border: '1px solid rgba(129, 140, 248, 0.4)',
                      boxShadow: isHovered ? '0 0 15px rgba(129, 140, 248, 0.5)' : 'none',
                      color: isHovered ? '#fff' : 'var(--accent)',
                      transition: 'all 0.3s ease',
                      zIndex: 10,
                    }}
                  >
                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                    >
                      <Icon size={22} />
                    </motion.div>
                  </div>
                )
              })}
            </motion.div>

            {/* Profile Image */}
            <motion.div 
              style={{ 
                position: 'relative', 
                zIndex: 2, 
                borderRadius: '50%', 
                width: '280px', 
                height: '280px', 
                overflow: 'hidden', 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center',
                boxShadow: isHovered ? '0 0 30px rgba(129, 140, 248, 0.3)' : 'none',
                border: isHovered ? '3px solid rgba(129, 140, 248, 0.5)' : '3px solid transparent',
                transition: 'all 0.3s ease'
              }}
              whileHover={{ scale: 1.05 }}
            >
              <img src="/KK.jpeg" alt="Keerthi Kumar" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', transform: 'scale(1.1)' }} />
            </motion.div>
          </div>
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
