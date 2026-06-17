import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLenis } from 'lenis/react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setMenuOpen(false);
    if (lenis) {
      lenis.scrollTo(targetId);
    } else {
      document.querySelector(targetId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { id: "about", title: "About" },
    { id: "experience", title: "Experience" },
    { id: "projects", title: "Projects" },
    { id: "contact", title: "Contact" },
  ];

  return (
    <>
      <nav className={`floating-nav ${scrolled ? 'scrolled' : ''}`}>
        <div style={{ cursor: 'pointer', zIndex: 101 }} onClick={(e) => { e.preventDefault(); setMenuOpen(false); if (lenis) lenis.scrollTo(0); else window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
          <p style={{ color: 'white', fontSize: '1.2rem', fontWeight: 'bold', margin: 0, letterSpacing: '-1px' }}>
            Keerthi <span style={{ color: '#a1a1aa', fontWeight: 400 }}>Kumar</span>
          </p>
        </div>

        {/* Desktop Links */}
        <ul className="desktop-links" style={{ display: 'flex', gap: '0.5rem', listStyle: 'none', margin: 0 }}>
          {navLinks.map((link) => (
             <li key={link.id}>
               <a href={`#${link.id}`} className="nav-link" onClick={(e) => handleNavClick(e, `#${link.id}`)}>
                 {link.title}
               </a>
             </li>
          ))}
        </ul>

        {/* Mobile Toggle */}
        <div className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)} style={{ cursor: 'pointer', zIndex: 101 }}>
          {menuOpen ? <X color="#fff" /> : <Menu color="#fff" />}
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mobile-menu-glass"
          >
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '3rem', alignItems: 'center', padding: 0 }}>
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} onClick={(e) => handleNavClick(e, `#${link.id}`)} style={{
                    color: '#fff',
                    textDecoration: 'none',
                    fontSize: '2rem',
                    fontWeight: 500,
                  }}>
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
