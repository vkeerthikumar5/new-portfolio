import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      name: "Pramiti: AI-Powered Platform",
      description: "Document intelligence, question answering with Gemini LLM, and organization analytics platform.",
      tech: "React + Django + Gemini LLM",
      link: "https://pramiti.vercel.app/"
    },
    {
      name: "TalentMatch AI",
      description: "AI-powered HR Automation System with AI screening, resume parsing, and an administrative dashboard.",
      tech: "React + Django + Gemini LLM",
      link: "https://talent-match-ai-seven.vercel.app/"
    },
    {
      name: "CareConnect",
      description: "Doctor Appointment System featuring a booking platform and automated time slots for optimal scheduling.",
      tech: "React + Django",
      link: "https://care-connect-ruddy.vercel.app/"
    },
    {
      name: "Learnify LMS",
      description: "Learning Management System facilitating course creation, video lessons, and role-based access.",
      tech: "React + Laravel",
      link: "https://github.com/vkeerthikumar5/learnify"
    },
    {
      name: "College Website",
      description: "A complete platform with department pages, staff info, and a student grievance management system.",
      tech: "Laravel",
      link: "https://www.aucet.in/"
    },
    {
      name: "Vehicle Rental Service",
      description: "Streamlined vehicle booking solution equipped with advanced filtering and customized form handling.",
      tech: "React",
      link: "https://kss-vehicle-rental.vercel.app/"
    }
  ];

  return (
    <section id="projects" className="container section-wrapper">
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
      >
        <p className="subheading">My work</p>
        <h2 className="heading">Projects.</h2>
      </motion.div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '2rem',
        marginTop: '3rem'
      }}>
        {projects.map((project, index) => (
          <motion.div
            key={project.name}
            className="glass-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            viewport={{ once: true }}
            style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
          >
            <h3 style={{ fontSize: '1.6rem', fontWeight: 700, marginBottom: '1rem', color: '#fff' }}>{project.name}</h3>
            <p style={{ color: 'var(--text-dim)', flexGrow: 1, marginBottom: '1.5rem', lineHeight: 1.6, textAlign: 'justify' }}>{project.description}</p>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 'auto' }}>
              <p style={{ color: 'var(--accent)', fontWeight: 600, marginBottom: '0' }}>{project.tech}</p>
              
              {project.link && (
                 <a 
                   href={project.link} 
                   target="_blank" 
                   rel="noreferrer" 
                   title="View Project"
                   style={{ 
                     display: 'flex', 
                     alignItems: 'center', 
                     justifyContent: 'center',
                     width: '45px',
                     height: '45px',
                     borderRadius: '50%',
                     background: 'rgba(255,255,255,0.05)',
                     border: '1px solid rgba(255,255,255,0.1)',
                     color: '#fff',
                     textDecoration: 'none',
                     transition: 'all 0.3s ease'
                   }}
                   onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.15)'; e.currentTarget.style.transform = 'scale(1.1)'; }}
                   onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.transform = 'scale(1)'; }}
                 >
                   {project.link.includes('github.com') ? <Github size={20} /> : <ExternalLink size={20} />}
                 </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
