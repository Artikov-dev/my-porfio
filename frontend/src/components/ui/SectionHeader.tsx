import React from 'react';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { transition } from '@/lib/motion';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: React.ReactNode;
  align?: 'left' | 'center';
  action?: React.ReactNode;
  className?: string;
}

// Same heading block for every section: small accent label, title, optional lead text
export const SectionHeader = ({ eyebrow, title, description, align = 'left', action, className }: SectionHeaderProps) => (
  <ScrollReveal className={cn('mb-10 md:mb-14', className)}>
    <div
      className={cn(
        'flex flex-col gap-4',
        align === 'center' ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'
      )}
    >
      <div className={cn('flex flex-col gap-3', align === 'center' && 'items-center')}>
        {eyebrow && (
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
            {/* The little line grows in when the header scrolls into view */}
            <motion.span
              className="h-px w-6 bg-primary/60 origin-left"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={transition('slow', 0.2)}
              aria-hidden="true"
            />
            {eyebrow}
          </span>
        )}
        <h2 className="text-3xl md:text-[2.75rem] md:leading-[1.1] font-bold text-foreground">{title}</h2>
        {description && (
          <p className={cn('max-w-2xl text-base md:text-lg leading-relaxed text-text-secondary', align === 'center' && 'mx-auto')}>
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  </ScrollReveal>
);
