'use client';
import { useState, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

export default function TrailerHero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isStarted, setIsStarted] = useState(false);
  const [showImages, setShowImages] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleStart = () => {
    setIsStarted(true);
    if (audioRef.current) {
      audioRef.current.play();
      audioRef.current.volume = 0.4;
    }
    setTimeout(() => {
      setShowImages(true);
    }, 3500);
  };

  const handleReset = () => {
    setIsStarted(false);
    setShowImages(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden flex items-center justify-center">
      {/* 1. AUDIO ELEMENT */}
      <audio ref={audioRef} src="/audio/theme.mp3" loop />

      {/* 2. SVG FILTER FOR ELECTRICITY */}
      <svg className="absolute w-0 h-0">
        <filter id="electric-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="1">
            <animate attributeName="seed" from="1" to="100" dur="0.5s" repeatCount="indefinite" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" scale="30" />
        </filter>
      </svg>

      {/* 3. MAIN CONTENT LAYER */}
      <AnimatePresence>
        {!isStarted && (
          <motion.div 
            key="intro"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="z-[60] flex flex-col items-center gap-8"
          >
            <Image src="/netflix.png" alt="Netflix" width={180} height={50} className="object-contain" />
            <button 
              onClick={handleStart}
              className="px-10 py-4 border-2 border-red-600 text-red-600 font-bold uppercase tracking-[0.5em] hover:bg-red-600 hover:text-white transition-all duration-500"
            >
              Peek-a-boo
            </button>
          </motion.div>
        )}

        {isStarted && !showImages && (
          <motion.div 
            key="text-flow"
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center p-6 text-center"
          >
            <div className="flex flex-wrap justify-center gap-x-4 max-w-2xl">
              {["Let's", "begin", "with", "the", "end", "of", "the", "story"].map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, filter: "blur(10px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  transition={{ delay: i * 0.3, duration: 0.8 }}
                  className="text-3xl md:text-5xl font-light tracking-widest text-white/80"
                >
                  {word}
                </motion.span>
              ))}
            </div>
          </motion.div>
        )}

        {showImages && (
          <motion.div 
            key="reveal-page"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            className="relative w-full h-full flex items-center justify-center"
          >
            <button onClick={handleReset} className="absolute top-8 right-8 z-[70] text-zinc-500 hover:text-white uppercase text-xs tracking-[0.3em] transition-colors border-b border-zinc-800 pb-1">
              ← Close Experience
            </button>
            <div className="absolute top-8 left-8 z-[70] opacity-80">
               <Image src="/netflix.png" alt="Netflix" width={100} height={30} className="object-contain" />
            </div>
            <div className="flex-1 flex justify-end pr-12 hidden lg:flex">
              <h1 className="text-red-700 text-8xl font-black italic uppercase animate-flicker">Stranger</h1>
            </div>
            <div onMouseMove={handleMouseMove} className="relative h-[80vh] aspect-[2/3] overflow-hidden bg-zinc-950 border border-white/5 cursor-none">
              <Image src="/vecna.jpeg" alt="Vecna" fill className="object-cover unoptimized" />
              <div 
                className="absolute inset-0 z-10 pointer-events-none"
                style={{
                  WebkitMaskImage: `radial-gradient(circle 120px at ${mousePos.x}px ${mousePos.y}px, black 40%, transparent 100%)`,
                  maskImage: `radial-gradient(circle 120px at ${mousePos.x}px ${mousePos.y}px, black 40%, transparent 100%)`,
                }}
              >
                <Image src="/will.jpeg" alt="Will" fill className="object-cover unoptimized contrast-125 brightness-110" />
              </div>
              <div 
                className="absolute pointer-events-none z-20 electric-reveal"
                style={{
                  left: mousePos.x,
                  top: mousePos.y,
                  transform: 'translate(-50%, -50%)',
                  width: '240px',
                  height: '240px',
                  border: '2px solid white',
                  borderRadius: '50%',
                  boxShadow: '0 0 20px #fff, inset 0 0 20px #fff, 0 0 40px #ff0000',
                }}
              />
            </div>
            <div className="flex-1 flex justify-start pl-12 hidden lg:flex">
              <h1 className="text-red-700 text-8xl font-black italic uppercase animate-flicker">Things</h1>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- 4. VHS OVERLAYS (Outside AnimatePresence but inside main div) --- */}
      <div className="vhs-overlay pointer-events-none" />
      <div className="scanlines pointer-events-none" />
      
    </div>
  );
}