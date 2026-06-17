import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Mail, MapPin } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [result, setResult] = React.useState("");

  const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    // PASTE YOUR WEB3FORMS ACCESS KEY HERE:
    formData.append("access_key", "5c793d3c-c2fa-4ecd-9de3-7bb8f65e3960");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Message Sent Successfully!");
      event.target.reset();
      setTimeout(() => setResult(""), 5000);
    } else {
      console.log("Error", data);
      setResult(data.message);
      setTimeout(() => setResult(""), 5000);
    }
  };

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
            Let's build<br />
            <span style={{ color: '#a1a1aa' }}>something</span><br />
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
          <form className="contact-form" onSubmit={onSubmit}>
            <div className="input-group">
              <input type="text" name="name" className="minimal-input" placeholder="What's your name?" required />
            </div>

            <div className="input-group">
              <input type="email" name="email" className="minimal-input" placeholder="Your email address" required />
            </div>

            <div className="input-group">
              <textarea
                name="message"
                className="minimal-input"
                rows="4"
                placeholder="Tell me about your project..."
                required
              ></textarea>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginTop: '2rem' }}>
              <button type="submit" className="submit-btn" style={{ margin: 0 }}>
                Send Message <ArrowRight size={18} />
              </button>
              {result && <span style={{ color: '#a1a1aa', fontSize: '0.95rem' }}>{result}</span>}
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
