import React from 'react';
import { motion } from 'motion/react';
import { SectionHeading, Divider } from './Ornaments';

export const Celebration: React.FC = () => {
  return (
    <section aria-label="Celebration details" id="celebration" className="relative py-20 sm:py-28 px-8 sm:px-6 bg-transparent">
      <div className="relative mx-auto max-w-xl text-center">
        <SectionHeading eyebrow="When & where" title="The Celebration" className="mb-10 sm:mb-12" />

        <motion.div
          className="flex flex-col items-center text-[#2E1A47]"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <p className="font-cormorant italic text-2xl sm:text-3xl">Monday</p>
          <p className="mt-1 font-cinzel tracking-[0.2em] text-base sm:text-lg">25th of January 2027</p>
          <p className="mt-3 font-cormorant text-xl sm:text-2xl text-[#3A3A3A]">9.00 AM</p>

          <Divider className="my-6" />

          <p className="font-cinzel uppercase tracking-[0.2em] text-base sm:text-lg">The Epitome Hotel</p>
          <p className="mt-1 font-cormorant italic text-xl sm:text-2xl text-[#3A3A3A]">Kurunegala</p>

          <a
            href="https://www.google.com/maps/search/?api=1&query=The+Epitome+Hotel+Kurunegala"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block px-9 py-3 border border-[#7E57C2] text-[#2E1A47] font-cinzel text-xs sm:text-sm uppercase tracking-[0.3em] bg-[#FFFFFF]/80 hover:bg-[#2E1A47] hover:text-[#EDE7F6] transition-colors duration-300"
          >
            View Map
          </a>
        </motion.div>
      </div>
    </section>
  );
};
