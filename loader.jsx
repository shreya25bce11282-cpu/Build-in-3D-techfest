import React from 'react';
import { useProgress } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';

// Shows real loading progress (from R3F/drei) instead of a fake spinner,
// then fades itself out once the scene is ready.
const Loader = () => {
  const { progress, active } = useProgress();

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="loader-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
        >
          <div className="loader-title">TECHFEST</div>
          <div className="loader-bar-track">
            <motion.div
              className="loader-bar-fill"
              animate={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut' }}
            />
          </div>
          <div className="loader-percent">{Math.floor(progress)}%</div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loader;