import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Full-detail popup for a single event. Closes on backdrop click, the ✕ button,
// or Escape — the three ways people actually expect a modal to close.
const EventModal = ({ event, onClose }) => {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    // Lock page scroll while the modal is open
    document.body.style.overflow = event ? 'hidden' : '';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [event, onClose]);

  return (
    <AnimatePresence>
      {event && (
        <motion.div
          className="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="modal-card"
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>

            <span className="event-tag">{event.tag}</span>
            <h3 id="modal-title">{event.title}</h3>
            <p className="modal-desc">{event.description}</p>

            <div className="modal-meta">
              <div><span className="modal-meta-label">Date</span><span>{event.date}</span></div>
              <div><span className="modal-meta-label">Duration</span><span>{event.duration}</span></div>
              <div><span className="modal-meta-label">Team Size</span><span>{event.team}</span></div>
              <div><span className="modal-meta-label">Prize</span><span>{event.prize}</span></div>
            </div>

            <button className="btn" style={{ marginTop: '2rem' }}>REGISTER FOR THIS EVENT</button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EventModal;