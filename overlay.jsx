import React, { useState, useRef, useEffect } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import EventModal from './eventmodal';

// ── Small reusable pieces ────────────────────────────────────────────────

// Counts up to `value` once it scrolls into view — used for the stat row.
const Counter = ({ value, suffix = '' }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.6,
      ease: 'easeOut',
      onUpdate: (v) => setDisplay(Math.floor(v)),
    });
    return () => controls.stop();
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display.toLocaleString()}
      {suffix}
    </span>
  );
};

// A card that tilts toward the cursor, and opens the event modal on click/tap.
const TiltCard = ({ children, className = '', onClick }) => {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `perspective(800px) rotateY(${px * 10}deg) rotateX(${-py * 10}deg) translateZ(10px)`;
  };

  const handleLeave = () => {
    if (ref.current) ref.current.style.transform = 'perspective(800px) rotateY(0) rotateX(0)';
  };

  return (
    <div
      ref={ref}
      className={`tilt-card ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === 'Enter') onClick?.(); }}
    >
      {children}
    </div>
  );
};

// Countdown to the event — set your real date here.
const useCountdown = (targetDate) => {
  const [timeLeft, setTimeLeft] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, new Date(targetDate) - new Date());
      setTimeLeft({
        d: Math.floor(diff / 86400000),
        h: Math.floor((diff / 3600000) % 24),
        m: Math.floor((diff / 60000) % 60),
        s: Math.floor((diff / 1000) % 60),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  return timeLeft;
};

// ── Content data (edit freely) ───────────────────────────────────────────

const EVENTS = [
  {
    title: 'Hackfest', tag: 'AI/ML',
    blurb: '24-hour build sprint solving real-world problems with applied ML.',
    description: 'A 24-hour build sprint where teams ship a working ML-powered prototype against a real-world problem statement, judged by industry mentors on impact and technical depth.',
    date: 'Day 1 – Day 2', duration: '24 hrs', team: '2–4', prize: '₹2,00,000',
  },
  {
    title: 'RoboWars', tag: 'Robotics',
    blurb: 'Combat bots collide in the arena — design, build, destroy.',
    description: 'Design and build a combat-ready bot to battle it out in the arena. Bring your own chassis or use the provided kit — last bot standing wins.',
    date: 'Day 2', duration: '6 hrs', team: '3–5', prize: '₹1,50,000',
  },
  {
    title: 'Quantum Quiz', tag: 'Science',
    blurb: 'A rapid-fire test of tech trivia across every domain of the fest.',
    description: 'A rapid-fire, multi-round quiz spanning physics, computing, and pop-science — for the team that reads everything and forgets nothing.',
    date: 'Day 1', duration: '2 hrs', team: '2', prize: '₹40,000',
  },
  {
    title: 'CodeStorm', tag: 'CP',
    blurb: 'Competitive programming rounds with escalating difficulty.',
    description: 'Solo competitive programming rounds with escalating difficulty tiers, ICPC-style scoring, and a live leaderboard.',
    date: 'Day 1', duration: '3 hrs', team: 'Solo', prize: '₹75,000',
  },
  {
    title: 'DesignLab', tag: 'UI/UX',
    blurb: 'Prototype a product end-to-end in a single high-pressure sprint.',
    description: 'Take a brief from zero to a clickable prototype in one sprint — judged on usability, visual language, and how well you defend your decisions.',
    date: 'Day 2', duration: '5 hrs', team: '1–3', prize: '₹50,000',
  },
  {
    title: 'Startup Pitch', tag: 'Entrepreneurship',
    blurb: 'Pitch your idea to real investors and industry judges.',
    description: 'Pitch a startup idea — existing or brand new — to a panel of VCs and founders. Top teams get mentorship slots alongside prize money.',
    date: 'Day 3', duration: '1 hr slots', team: '1–4', prize: '₹1,00,000',
  },
];

const SPEAKERS = [
  { name: 'Dr. A. Rao', role: 'Quantum Computing Researcher' },
  { name: 'M. Chen', role: 'Robotics Lead, Boston Dynamics' },
  { name: 'S. Iyer', role: 'AI Ethics, DeepMind' },
];

// ── Main overlay ─────────────────────────────────────────────────────────

const Overlay = () => {
  const countdown = useCountdown('2026-12-25T09:00:00');
  const [activeEvent, setActiveEvent] = useState(null);

  return (
    <div className="scroll-container">
      <section className="section" id="hero">
        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
          <h1 className="hero-title">TECHFEST</h1>
          <p className="subtitle">THE QUANTUM REALM</p>
          <button className="btn" style={{ marginTop: '2rem' }}>INITIATE SEQUENCE</button>
        </motion.div>
        <div className="scroll-cue" aria-hidden="true">
          <span className="scroll-cue-mouse"><span className="scroll-cue-dot" /></span>
          <span className="scroll-cue-text">SCROLL</span>
        </div>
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
          <div className="stat-row">
            <div className="stat"><span className="stat-num"><Counter value={50000} suffix="+" /></span><span className="stat-label">Attendees</span></div>
            <div className="stat"><span className="stat-num"><Counter value={120} suffix="+" /></span><span className="stat-label">Events</span></div>
            <div className="stat"><span className="stat-num">₹<Counter value={50} suffix="L+" /></span><span className="stat-label">Prize Pool</span></div>
          </div>
          <button className="btn">EXPLORE DATA</button>
        </motion.div>
      </section>

      <section className="section" id="events">
        <motion.div
          className="events-wrap"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">SIMULATIONS</h2>
          <p className="section-lead">
            High-stakes hackathons, neural-link workshops, and algorithmic battles. Tap a card for full details.
          </p>
          <div className="event-grid">
            {EVENTS.map((ev) => (
              <TiltCard key={ev.title} className="event-card" onClick={() => setActiveEvent(ev)}>
                <span className="event-tag">{ev.tag}</span>
                <h3>{ev.title}</h3>
                <p>{ev.blurb}</p>
                <span className="event-card-cta">VIEW DETAILS →</span>
              </TiltCard>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="section" id="speakers">
        <motion.div
          className="glass-card"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">TRANSMISSIONS</h2>
          <p>Signals from the field — hear from the people building what's next.</p>
          <ul className="speaker-list">
            {SPEAKERS.map((sp) => (
              <li key={sp.name}>
                <strong>{sp.name}</strong>
                <span>{sp.role}</span>
              </li>
            ))}
          </ul>
          <button className="btn">ACCESS SCHEDULE</button>
        </motion.div>
      </section>

      <section className="section" style={{ alignItems: 'center', textAlign: 'center' }} id="register">
        <motion.div initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }}>
          <h2 className="section-title" style={{ textShadow: '0 0 20px #ff007f' }}>BECOME A NODE</h2>
          <p className="subtitle" style={{ marginBottom: '2rem', color: '#fff' }}>NETWORK ACCESS GRANTED</p>

          <div className="countdown" aria-label="Countdown to Techfest">
            {[['DAYS', countdown.d], ['HRS', countdown.h], ['MIN', countdown.m], ['SEC', countdown.s]].map(([label, val]) => (
              <div className="countdown-box" key={label}>
                <span className="countdown-num">{String(val).padStart(2, '0')}</span>
                <span className="countdown-label">{label}</span>
              </div>
            ))}
          </div>

          <button className="btn" style={{ marginTop: '2.5rem' }}>SECURE TICKET</button>
        </motion.div>
      </section>

      <footer className="site-footer">
        <p>© 2026 TECHFEST · IIT BOMBAY</p>
        <div className="footer-links">
          <a href="#hero">INSTAGRAM</a>
          <a href="#hero">TWITTER</a>
          <a href="#hero">LINKEDIN</a>
        </div>
      </footer>

      <EventModal event={activeEvent} onClose={() => setActiveEvent(null)} />
    </div>
  );
};

export default Overlay;