import React from 'react';
import { motion } from 'framer-motion';
import { transition } from '@/lib/motion';

// A short fade-in for each page. The old double "curtain" + blur took ~1.5s per navigation,
// which made every click feel slow (and blur filters are expensive to animate).
export const PageWrapper = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 8 }}
    animate={{ opacity: 1, y: 0 }}
    transition={transition('base')}
    className={className}
  >
    {children}
  </motion.div>
);
