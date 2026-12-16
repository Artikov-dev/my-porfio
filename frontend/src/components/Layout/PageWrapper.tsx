import React from 'react';
import { motion } from 'framer-motion';

// A short fade between pages. The old double "curtain" + blur took ~1.5s per navigation,
// which made every click feel slow (and blur filters are expensive to animate).
export const PageWrapper = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);
