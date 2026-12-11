import React from 'react';
import { motion } from 'motion/react';

/** Thin gold line — diamond — thin gold line */
export const Divider: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
    <span className="h-px w-14 sm:w-20 bg-gradient-to-r from-transparent to-[#7E57C2]" />
    <svg width="9" height="9" viewBox="0 0 9 9" fill="none">
      <polygon points="4.5,0 9,4.5 4.5,9 0,4.5" fill="#7E57C2" />
    </svg>
    <span className="h-px w-14 sm:w-20 bg-gradient-to-l from-transparent to-[#7E57C2]" />
  </div>
);

/** Shared heading: small Cinzel eyebrow, gold script title, divider */
export const SectionHeading: React.FC<{ eyebrow: string; title: string; className?: string }> = ({
  eyebrow,
  title,
  className = '',
}) => (
  <motion.div
    className={`text-center ${className}`}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.9, ease: 'easeOut' }}
  >
    <p className="font-cinzel uppercase tracking-[0.4em] text-xs sm:text-sm text-[#2E1A47]">{eyebrow}</p>
    <h2 className="mt-2 font-script text-gold-foil text-6xl sm:text-7xl leading-[1.2] tracking-normal">{title}</h2>
    <Divider className="mt-3" />
  </motion.div>
);
