import React from 'react';
import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';

const skills = [
  { name: 'HTML', color: 'E34F26', slug: 'html5' },
  { name: 'CSS', color: '1572B6', slug: 'css' },
  { name: 'Javascript', color: 'F7DF1E', slug: 'javascript' },
  { name: 'React', color: '61DAFB', slug: 'react' },
  { name: 'NodeJS', color: '339933', slug: 'nodedotjs' },
  { name: 'Express JS', color: 'ffffff', slug: 'express' },
  { name: 'Tailwind CSS', color: '06B6D4', slug: 'tailwindcss' },
  { name: 'Bootstrap', color: '7952B3', slug: 'bootstrap' },
  { name: 'Python', color: 'ffffff', slug: 'python' },
  { name: 'Django', color: 'ffffff', slug: 'django' },
  { name: 'PHP', color: '777BB4', slug: 'php' },
  { name: 'Laravel', color: 'FF2D20', slug: 'laravel' },
  { name: 'MySQL', color: '4479A1', slug: 'mysql' },
  { name: 'MongoDB', color: '47A248', slug: 'mongodb' },
  { name: 'Git', color: 'F05032', slug: 'git' },
  { name: 'Restful APIs', color: 'ffffff', slug: 'api' },
  { name: 'VS Code', customImage: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg' },
  { name: 'Render', color: 'ffffff', slug: 'render' },
  { name: 'Vercel', color: 'ffffff', slug: 'vercel' },
  { name: 'Netlify', color: '00C7B7', slug: 'netlify' }
];

const Experience = () => {
  return (
    <section id="experience" className="container section-wrapper">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <p className="subheading">What I've done so far</p>
        <h2 className="heading">Experience & Skills.</h2>
      </motion.div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', marginTop: '3rem' }}>
        <div style={{ flex: '1 1 100%' }}>
          <h3 style={{ fontSize: '2rem', marginBottom: '2rem', color: '#fff' }}>Technical Skills</h3>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: (index % 10) * 0.05 }}
                viewport={{ once: true }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  padding: '1rem 2rem',
                  borderRadius: '9999px',
                  color: '#fff',
                  fontWeight: '500',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
                  cursor: 'pointer',
                  transition: 'background 0.3s ease, transform 0.3s ease'
                }}
                onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(255, 255, 255, 0.02)'; e.currentTarget.style.transform = 'translateY(0)'; }}
              >
                {skill.slug === 'api' ? <Globe color="#fff" size={20} /> : <img src={skill.customImage || `https://cdn.simpleicons.org/${skill.slug}/${skill.color}`} alt={skill.name} style={{ width: '20px', height: '20px' }} />}
                {skill.name}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
