import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { submitToGoogleSheet } from '../googleSheets';
import { SectionHeading } from './Ornaments';

export const RSVPForm: React.FC = () => {
  const [searchParams] = useSearchParams();
  const urlPrefix = searchParams.get('prefix');
  const urlName = searchParams.get('name');
  const initialName = urlName ? `${urlPrefix ? `${urlPrefix} ` : ''}${urlName}` : '';

  const [name, setName] = useState(initialName);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRSVP = async (status: 'Accepts' | 'Declines') => {
    if (!name.trim()) {
      setError('Please enter your name');
      return;
    }
    
    setIsSubmitting(true);
    setError(null);
    try {
      await submitToGoogleSheet('rsvp', { 
        name, 
        status, 
        submittedAt: new Date().toISOString() 
      });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      setError('Failed to submit RSVP. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="rsvp" aria-label="RSVP" className="py-20 sm:py-28 px-8 sm:px-6 bg-transparent">
      <div className="mx-auto max-w-xl text-center text-[#2E1A47]">
        <SectionHeading eyebrow="RSVP" title="Kindly Respond" className="mb-8" />

        <p className="font-cormorant italic text-xl sm:text-2xl text-[#3A3A3A]">
          Kindly reply by the 10th of January 2027
        </p>

        <div className="mt-10 sm:mt-12">
          {submitted ? (
            <div className="mx-auto max-w-sm px-6 py-8 border border-[#7E57C2]/50 bg-[#FFFFFF]/85 outline outline-1 outline-offset-[6px] outline-[#7E57C2]/25">
              <p className="font-script text-gold-foil text-5xl leading-[1.2]">Thank you</p>
              <p className="mt-2 font-cormorant italic text-lg text-[#3A3A3A]">Your response has been recorded.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-6 items-center w-full max-w-xs mx-auto">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                aria-label="Your name"
                className="w-full bg-transparent border-b border-[#7E57C2] text-center text-[#2E1A47] pb-2 font-cormorant italic text-xl focus:outline-none focus:border-[#2E1A47] transition-colors placeholder:text-[#2E1A47]/40"
                disabled={isSubmitting}
              />
              {error && <p className="-mt-3 font-cormorant italic text-base text-[#9B2C2C]">{error}</p>}
              <div className="flex flex-col items-center gap-3 w-full mt-2">
                <button
                  type="button"
                  onClick={() => handleRSVP('Accepts')}
                  disabled={isSubmitting}
                  className="w-full py-4 font-cinzel text-xs sm:text-sm uppercase tracking-[0.3em] bg-[#2E1A47] text-[#EDE7F6] border border-[#2E1A47] hover:bg-[#7E57C2] hover:border-[#7E57C2] hover:text-white transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isSubmitting ? 'Submitting…' : 'Joyfully Accepts'}
                </button>
                <button
                  type="button"
                  onClick={() => handleRSVP('Declines')}
                  disabled={isSubmitting}
                  className="w-full py-4 font-cinzel text-xs sm:text-sm uppercase tracking-[0.3em] bg-[#FFFFFF]/70 text-[#2E1A47] border border-[#7E57C2] hover:bg-[#FFFFFF] transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isSubmitting ? 'Submitting…' : 'Regretfully Declines'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
