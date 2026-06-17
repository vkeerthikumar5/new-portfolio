import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="container section-wrapper" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <p className="subheading">Introduction</p>
        <h2 className="heading">About Me.</h2>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
        viewport={{ once: true }}
        style={{ color: '#aaa6c3', fontSize: '1.2rem', lineHeight: '2rem', maxWidth: '800px', textAlign: 'justify' }}
      >
        I’m Keerthi Kumar, an aspiring IT professional and Full Stack Developer with a strong foundation in the MERN stack, Laravel, and React. 
        I’m passionate about creating secure, scalable, and user-centric web applications. With hands-on experience in both frontend and backend development, 
        I focus on performance optimization, clean UI/UX design, and efficient data handling. Currently pursuing my final year of B.Tech, 
        I’ve built several academic and personal projects that reflect my practical approach to problem-solving.
        <br/><br/>
        I’m a quick learner, a team player, and constantly stay updated with the latest industry trends and technologies. I enjoy collaborating on meaningful projects that push my boundaries and help me grow as a developer.
      </motion.p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', marginTop: '4rem' }}>
        {/* Simple static cards for skills */}
        {[
          { title: 'Frontend', desc: 'HTML, CSS, JavaScript, React, Tailwind CSS, Bootstrap' },
          { title: 'Backend', desc: 'NodeJS, Express JS, Python (Django), PHP (Laravel)' },
          { title: 'Database & Tools', desc: 'MySQL, MongoDB, Git, REST APIs, VS Code, Vercel, Render, Netlify' }
        ].map((role, idx) => (
          <motion.div
            key={role.title}
            className="glass-card"
            style={{ flex: '1 1 300px', textAlign: 'center' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 + idx * 0.2 }}
            viewport={{ once: true }}
          >
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: '#fff' }}>{role.title}</h3>
            <p style={{ color: 'var(--text-dim)' }}>{role.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default About;
