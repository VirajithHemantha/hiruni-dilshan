import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Music, Music2, Volume2, VolumeX } from 'lucide-react';
import { FloatingPetals } from './components/FloatingPetals';

import { Countdown } from './components/Countdown';
import { Celebration } from './components/Celebration';
import { NoteFromUs } from './components/NoteFromUs';
import { Timeline } from './components/Timeline';

import { RSVPForm } from './components/RSVPForm';
import { Footer } from './components/Footer';

import { HeroContent } from './components/HeroContent';
import { CornerFlowers } from './components/CornerFlowers';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AdminPage } from './components/AdminPage';

function LandingPage() {
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const weddingDate = new Date('2027-01-25T09:00:00+05:30');

  const startMusic = () => {
    if (audioRef.current && !isMusicPlaying) {
      audioRef.current.play().catch(err => console.log("Audio play blocked: ", err));
      setIsMusicPlaying(true);
    }
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isMusicPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(err => console.log("Audio play blocked: ", err));
      }
      setIsMusicPlaying(!isMusicPlaying);
    }
  };

  useEffect(() => {
    const handleInteraction = () => {
      if (audioRef.current && !isMusicPlaying) {
        audioRef.current.play().catch(err => console.log("Audio play blocked: ", err));
        setIsMusicPlaying(true);
      }
      // Remove listeners after first successful interaction
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
      window.removeEventListener('scroll', handleInteraction);
    };

    window.addEventListener('click', handleInteraction);
    window.addEventListener('touchstart', handleInteraction);
    window.addEventListener('scroll', handleInteraction);

    return () => {
      window.removeEventListener('click', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
      window.removeEventListener('scroll', handleInteraction);
    };
  }, [isMusicPlaying]);

  return (
    <div className="relative min-h-screen font-sans selection:bg-[#7E57C2] selection:text-[#111111] overflow-x-hidden bg-transparent">
      {/* Global Background Image */}
      <img
        src="/ChatGPT Image Sep 13, 2026, 12_41_42 AM.png"
        alt="Background"
        className="fixed top-0 left-0 w-screen h-screen object-cover -z-10"
      />

      <FloatingPetals />

      {/* Background Music */}
      <audio
        ref={audioRef}
        src="/Christina%20Perri%20-%20A%20Thousand%20Years%20for%20violin%20and%20piano%20(COVER)%20-%20Alison%20Sparrow.mp3"
        loop
      />

      <main className="relative z-10">
            {/* Music Toggle Button */}
            <button
              onClick={toggleMusic}
              className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-[60] w-12 h-12 sm:w-14 sm:h-14 bg-white/10 backdrop-blur-md border border-[#7E57C2]/30 rounded-full flex items-center justify-center text-[#7E57C2] hover:bg-[#7E57C2]/20 transition-all active:scale-90 shadow-lg group"
            >
              <div className="absolute inset-0 rounded-full border border-[#7E57C2]/40 scale-110 group-hover:scale-125 transition-transform" />
              {isMusicPlaying ? <Volume2 className="w-5 h-5 sm:w-6 sm:h-6" /> : <VolumeX className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>

            <HeroContent onStart={startMusic} />

            <NoteFromUs />


            <Countdown targetDate={weddingDate} />

            <Celebration />
            <Timeline />

            <RSVPForm />

            <Footer />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/admin" element={<AdminPage />} />
      </Routes>
    </Router>
  );
}
