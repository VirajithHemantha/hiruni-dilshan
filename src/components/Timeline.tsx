import React from 'react';
import { motion } from 'motion/react';
import { Heart, Camera, Car } from 'lucide-react';
import { SectionHeading } from './Ornaments';

const events = [
  { time: '9:00 AM', title: 'Arrival of guests', icon: Heart },
  { time: '9:20 AM', title: 'Poruwa ceremony', icon: Camera },
  { time: '4:00 PM', title: 'Bride and groom departure', icon: Car },
];

export const Timeline: React.FC = () => {
  return (
    <section aria-label="Wedding Timeline" id="timeline" className="relative w-full flex justify-center py-20 sm:py-28 px-8 sm:px-6 bg-transparent">
      <div className="w-full max-w-2xl">
        <SectionHeading eyebrow="Order of the day" title="Timeline" className="mb-12 sm:mb-14" />

        <div className="relative">
          {/* Vertical gold line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-2 bottom-2 w-px bg-gradient-to-b from-transparent via-[#7E57C2]/60 to-transparent" />

          <div className="space-y-10 sm:space-y-12">
            {events.map((event, index) => (
              <motion.div
                key={event.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.12 }}
                className={`flex flex-col md:flex-row items-center gap-3 md:gap-8 ${index % 2 === 0 ? '' : 'md:flex-row-reverse'}`}
              >
                <div className={`flex-1 w-full text-center ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <span className="font-cinzel text-lg sm:text-xl tracking-[0.15em] text-[#2E1A47] bg-[#FFFFFF]/80 px-2">
                    {event.time}
                  </span>
                </div>

                <div className="relative z-10 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#FFFFFF] border border-[#7E57C2]/60 flex items-center justify-center shadow-[0_6px_20px_rgba(94,53,177,0.15)] outline outline-1 outline-offset-4 outline-[#7E57C2]/25">
                  <event.icon className="w-5 h-5 sm:w-6 sm:h-6 text-[#7E57C2]" strokeWidth={1.4} />
                </div>

                <div className={`flex-1 w-full text-center ${index % 2 === 0 ? 'md:text-left' : 'md:text-right'}`}>
                  <h4 className="inline font-cormorant italic text-2xl sm:text-[1.7rem] text-[#2E1A47] leading-tight tracking-normal bg-[#FFFFFF]/80 px-2">
                    {event.title}
                  </h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
