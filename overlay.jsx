import React from 'react';
import { motion } from 'framer-motion';

const Overlay = () => {
  return (
    <div className="scroll-container">
      <section className="section" id="hero">
        <motion.div 
          initial={{ opacity: 0, y: 50 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          transition={{ duration: 1 }}
        >
          <h1 className="hero-title">TECHFEST</h1>
          <p className="subtitle">THE QUANTUM REALM</p>
          <button className="btn" style={{marginTop: '2rem'}}>INITIATE SEQUENCE</button>
        </motion.div>
      </section>
      
      <section className="section" id="about">
        <motion.div 
          className="glass-card"
          initial={{ opacity: 0, x: -50 }} 
          whileInView={{ opacity: 1, x: 0 }} 
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">THE CORE</h2>
          <p>
            Dive deep into the digital abyss. Techfest 2026 brings you face-to-face with the technologies 
            that are reshaping human existence. Prepare for a sensory overload of AI, Quantum Computing, and Neural Interfaces.
          </p>
          <button className="btn">EXPLORE DATA</button>
        </motion.div>
      </section>

      <section className="section" id="events">
        <motion.div 
          className="glass-card"
          initial={{ opacity: 0, x: 50 }} 
          whileInView={{ opacity: 1, x: 0 }} 
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">SIMULATIONS</h2>
          <p>
            Participate in high-stakes hackathons, neural-link workshops, and algorithmic battles. 
            The grid is waiting for your input. Will you break the system or build a new one?
          </p>
          <button className="btn">ACCESS SCHEDULE</button>
        </motion.div>
      </section>

      <section className="section" style={{ alignItems: 'center', textAlign: 'center' }} id="register">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }} 
          whileInView={{ opacity: 1, scale: 1 }} 
          transition={{ duration: 1 }}
        >
          <h2 className="section-title" style={{textShadow: '0 0 20px #ff007f'}}>BECOME A NODE</h2>
          <p className="subtitle" style={{marginBottom: '3rem', color: '#fff'}}>NETWORK ACCESS GRANTED</p>
          <button className="btn">SECURE TICKET</button>
        </motion.div>
      </section>
    </div>
  );
};

export default Overlay;
