import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { fadeUp, transition } from '@/lib/motion';

interface ScrollRevealProps {
  children: React.ReactNode;
  width?: 'fit-content' | '100%';
  delay?: number;
  className?: string;
  /** "up" (default): fade + rise. "scale": fade + grow slightly — for a hero-sized card */
  variant?: 'up' | 'scale';
}

const scaleIn = {
  hidden: { opacity: 0, scale: 0.96, y: 12 },
  visible: { opacity: 1, scale: 1, y: 0 },
};

// className goes on the outer box only (it used to be applied twice, doubling margins/widths)
export const ScrollReveal = ({ children, width = '100%', delay = 0, className, variant = 'up' }: ScrollRevealProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px 0px' });

  return (
    <div ref={ref} style={{ width }} className={`relative ${className || ''}`}>
      <motion.div
        variants={variant === 'scale' ? scaleIn : fadeUp}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        transition={transition('slow', delay)}
        className="h-full"
      >
        {children}
      </motion.div>
    </div>
  );
};
