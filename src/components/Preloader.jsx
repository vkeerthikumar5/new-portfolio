import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHtml5, FaCss3Alt, FaJs, FaPython, FaReact } from 'react-icons/fa';
import { SiDjango, SiMysql, SiMongodb, SiLaravel } from 'react-icons/si';

const icons = [
  { component: FaHtml5, color: '#E34F26' },
  { component: FaCss3Alt, color: '#1572B6' },
  { component: FaJs, color: '#F7DF1E' },
  { component: FaReact, color: '#61DAFB' },
  { component: FaPython, color: '#3776AB' },
  { component: SiDjango, color: '#092E20' },
  { component: SiLaravel, color: '#FF2D20' },
  { component: SiMongodb, color: '#47A248' },
];

const Preloader = ({ onLoaded }) => {
  const [progress, setProgress] = useState(0);
  const [iconIndex, setIconIndex] = useState(0);

  useEffect(() => {
    // Prevent scrolling while loading
    document.body.style.overflow = 'hidden';
    
    const totalDuration = 4500; 
    const intervalTime = 30;
    const steps = totalDuration / intervalTime;
    let currentStep = 0;

    // Progress counter
    const timer = setInterval(() => {
      currentStep++;
      const currentProgress = Math.min(Math.round((currentStep / steps) * 100), 100);
      setProgress(currentProgress);

      if (currentProgress >= 100) {
        clearInterval(timer);
        setTimeout(() => {
          document.body.style.overflow = ''; // Restore scrolling
          onLoaded();
        }, 500); // Small pause at 100% before firing exit
      }
    }, intervalTime);

    // Icon cycler
    const iconInterval = 850; // Slower, comfortable pace
    const iconTimer = setInterval(() => {
      setIconIndex((prev) => (prev + 1) % icons.length);
    }, iconInterval);

    return () => {
      document.body.style.overflow = '';
      clearInterval(timer);
      clearInterval(iconTimer);
    };
  }, [onLoaded]);

  const CurrentIcon = icons[iconIndex]?.component || FaReact;
  const currentColor = icons[iconIndex]?.color || '#61DAFB';

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: '-100vh' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }} // Smooth premium slide up easing
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: '#000410',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden'
      }}
    >
      <div style={{ position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', width: '200px', height: '200px' }}>
        {/* Animated Spinner Ring */}
        <motion.svg
          width="200"
          height="200"
          viewBox="0 0 100 100"
          style={{ position: 'absolute', transform: 'rotate(-90deg)' }}
        >
          {/* Glass Track */}
          <circle
            cx="50"
            cy="50"
            r="46"
            fill="none"
            stroke="rgba(255, 255, 255, 0.05)"
            strokeWidth="1.5"
          />
          {/* Glowing Fill */}
          <motion.circle
            cx="50"
            cy="50"
            r="46"
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ strokeDasharray: '290', strokeDashoffset: '290' }}
            animate={{ strokeDashoffset: 290 - (290 * progress) / 100 }}
            transition={{ ease: "linear", duration: 0.03 }}
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#a5b4fc" />
            </linearGradient>
          </defs>
        </motion.svg>

        {/* Pulsing Glow behind icon */}
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.15, 0.4, 0.15],
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{
            position: 'absolute',
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            background: currentColor,
            filter: 'blur(35px)',
            zIndex: 1,
            transition: 'background 0.3s ease'
          }}
        />

        {/* Changing Icons */}
        <AnimatePresence mode="wait">
          <motion.div
            key={iconIndex}
            initial={{ opacity: 0, scale: 0.5, rotate: -30 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 1.5, filter: 'blur(10px)' }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            style={{ zIndex: 2, display: 'flex', justifyContent: 'center', alignItems: 'center' }}
          >
            <CurrentIcon size={64} color={currentColor} />
          </motion.div>
        </AnimatePresence>
      </div>

      <div style={{ marginTop: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
        <div style={{ textAlign: 'center', width: '100%', padding: '0 1rem' }}>
          <p style={{
            fontSize: '0.95rem', 
            fontWeight: 300, 
            letterSpacing: '0.5px', 
            color: 'var(--text-dim)',
            margin: '0 0 0.8rem 0',
            lineHeight: 1.6,
            fontStyle: 'italic'
          }}>
            "Telling the <span style={{ color: 'var(--accent)', fontWeight: 500 }}>bugs</span> to look busy because we have a <span style={{ color: 'var(--accent)', fontWeight: 500 }}>guest</span>..."
          </p>
          <p style={{ 
            color: '#fff', 
            fontWeight: 600, 
            fontSize: '1rem', 
            letterSpacing: '4px',
            textTransform: 'uppercase',
            margin: 0
          }}>
            Welcome!
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.2rem' }}>
          <span style={{
            fontSize: '3.5rem', 
            fontFamily: 'Space Grotesk, sans-serif',
            fontWeight: 700, 
            color: '#fff',
            fontVariantNumeric: 'tabular-nums',
            lineHeight: 1
          }}>
            {progress}
          </span>
          <span style={{
            fontSize: '1.5rem',
            color: 'var(--accent)',
            fontWeight: 600
          }}>%</span>
        </div>
      </div>
    </motion.div>
  );
};

export default Preloader;
