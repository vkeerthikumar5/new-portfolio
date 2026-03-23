import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, MapPin } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="container section-wrapper" style={{ paddingBottom: '8rem' }}>
      <div className="contact-grid">
        {/* Left Side - Big Text */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="contact-info"
        >
          <h2 className="contact-heading">
            Let's build<br/>
            <span style={{ color: '#a1a1aa' }}>something</span><br/>
            amazing.
          </h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '4rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#a1a1aa' }}>
              <Mail size={20} />
              <a href="mailto:vkeerthikumar5@gmail.com" style={{ color: '#fff', textDecoration: 'none', fontSize: '1.1rem' }}>vkeerthikumar5@gmail.com</a>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#a1a1aa' }}>
              <MapPin size={20} />
              <span style={{ color: '#fff', fontSize: '1.1rem' }}>India</span>
            </div>
          </div>
        </motion.div>

        {/* Right Side - Minimal Form */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
            <div className="input-group">
              <input type="text" className="minimal-input" placeholder="What's your name?" required />
            </div>
            
            <div className="input-group">
              <input type="email" className="minimal-input" placeholder="Your email address" required />
            </div>
            
            <div className="input-group">
              <textarea 
                className="minimal-input" 
                rows="4" 
                placeholder="Tell me about your project..."
                required
              ></textarea>
            </div>

            <button type="submit" className="submit-btn" style={{ marginTop: '2rem' }}>
              Send Message <ArrowRight size={18} />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
