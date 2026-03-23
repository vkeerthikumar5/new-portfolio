import React from 'react';
import { Linkedin, Github, Mail, Instagram } from 'lucide-react';

const Footer = () => {
  const iconStyle = {
    color: '#94a3b8',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: '45px',
    height: '45px',
    borderRadius: '50%',
    background: 'rgba(255,255,255,0.03)',
    border: '1px solid rgba(255,255,255,0.05)',
    transition: 'all 0.3s ease'
  };

  return (
    <footer style={{ 
      borderTop: '1px solid rgba(255, 255, 255, 0.05)', 
      padding: '4rem 2rem', 
      textAlign: 'center',
      position: 'relative',
      zIndex: 10
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
        
        {/* Rich Social Links Block */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
          <a href="https://www.linkedin.com/in/vkeerthikumar5?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" 
             target="_blank" rel="noreferrer" title="LinkedIn" style={iconStyle}
             onMouseOver={(e) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
             onMouseOut={(e) => { e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.transform = 'translateY(0)' }}>
            <Linkedin size={22} />
          </a>
          
          <a href="https://github.com/vkeerthikumar5" 
             target="_blank" rel="noreferrer" title="Github" style={iconStyle}
             onMouseOver={(e) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
             onMouseOut={(e) => { e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.transform = 'translateY(0)' }}>
            <Github size={22} />
          </a>
          
          <a href="mailto:vkeerthikumar5@gmail.com" 
             title="Email" style={iconStyle}
             onMouseOver={(e) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
             onMouseOut={(e) => { e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.transform = 'translateY(0)' }}>
            <Mail size={22} />
          </a>
          
          <a href="https://www.instagram.com/vkeerthikumar5?igsh=ZW9pbWZvdW1raTE0" 
             target="_blank" rel="noreferrer" title="Instagram" style={iconStyle}
             onMouseOver={(e) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; e.currentTarget.style.transform = 'translateY(-3px)' }}
             onMouseOut={(e) => { e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; e.currentTarget.style.transform = 'translateY(0)' }}>
            <Instagram size={22} />
          </a>
        </div>

        <p style={{ color: '#ffffff', fontSize: '1.2rem', fontWeight: 'bold', margin: '0 0 -0.5rem 0', letterSpacing: '-1px' }}>
          Keerthi <span style={{ color: '#94a3b8', fontWeight: 400 }}>Kumar</span>
        </p>
        <p style={{ color: '#64748b', fontSize: '0.9rem', margin: 0 }}>
          © {new Date().getFullYear()} Keerthi Kumar. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
