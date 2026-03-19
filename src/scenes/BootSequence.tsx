import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../store';

const bootLines = [
  { text: '> AEGIS DEFENSE AI SYSTEM v4.7.2', delay: 0 },
  { text: '> Initializing kernel modules...', delay: 400 },
  { text: '> Loading cryptographic protocols... [OK]', delay: 800 },
  { text: '> Establishing secure uplink... [OK]', delay: 1300 },
  { text: '> Defense AI Core: ONLINE', delay: 1800 },
  { text: '> Loading Surveillance Modules... [OK]', delay: 2300 },
  { text: '> Neural Threat Engine: INITIALIZED', delay: 2700 },
  { text: '> Satellite Feed: CONNECTED', delay: 3100 },
  { text: '> Drone Network: 12 UNITS ACTIVE', delay: 3400 },
  { text: '> Sensor Grid: CALIBRATED', delay: 3700 },
  { text: '> SIGINT Array: OPERATIONAL', delay: 4000 },
  { text: '> Predictive Analysis Module: LOADED', delay: 4300 },
  { text: '> ════════════════════════════════════════', delay: 4600 },
  { text: '> SYSTEM STATUS: ALL MODULES OPERATIONAL', delay: 4900 },
  { text: '> CLEARANCE LEVEL: TOP SECRET // SCI', delay: 5200 },
  { text: '> MISSION BRIEFING: AWAITING OPERATOR...', delay: 5500 },
];

const BootSequence: React.FC = () => {
  const { setBootComplete } = useAppStore();
  const [visibleLines, setVisibleLines] = useState<number>(0);
  const [showPulse, setShowPulse] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  const handleBootComplete = useCallback(() => {
    setShowPulse(true);
    setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => setBootComplete(true), 1200);
    }, 1500);
  }, [setBootComplete]);

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    bootLines.forEach((line, index) => {
      timers.push(
        setTimeout(() => {
          setVisibleLines(index + 1);
          if (index === bootLines.length - 1) {
            setTimeout(handleBootComplete, 800);
          }
        }, line.delay)
      );
    });
    return () => timers.forEach(clearTimeout);
  }, [handleBootComplete]);

  return (
    <section className="relative w-full h-screen flex items-center justify-center bg-command-deeper overflow-hidden">
      {/* Flicker overlay */}
      <motion.div
        className="absolute inset-0 bg-command-deeper"
        animate={{ opacity: [0, 0.03, 0, 0.02, 0] }}
        transition={{ duration: 0.3, repeat: Infinity, repeatDelay: 2 }}
      />

      {/* Scanline effect */}
      <div className="absolute inset-0 pointer-events-none"
        style={{
          background: 'repeating-linear-gradient(0deg, rgba(0,255,157,0.015) 0px, rgba(0,255,157,0.015) 1px, transparent 1px, transparent 3px)',
        }}
      />

      <AnimatePresence>
        {!fadeOut && (
          <motion.div
            className="relative z-10 max-w-2xl w-full px-6"
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.8 }}
          >
            {/* Terminal header */}
            <div className="flex items-center gap-2 mb-4 pb-2 border-b border-command-green/20">
              <div className="w-2.5 h-2.5 rounded-full bg-command-red/70" />
              <div className="w-2.5 h-2.5 rounded-full bg-command-amber/70" />
              <div className="w-2.5 h-2.5 rounded-full bg-command-green/70" />
              <span className="ml-3 text-[10px] font-mono text-command-green/40 tracking-wider">
                AEGIS://terminal/boot
              </span>
            </div>

            {/* Boot lines */}
            <div className="font-mono text-xs md:text-sm space-y-1">
              {bootLines.slice(0, visibleLines).map((line, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`${
                    line.text.includes('[OK]')
                      ? 'text-command-green'
                      : line.text.includes('═')
                        ? 'text-command-green/30'
                        : line.text.includes('TOP SECRET')
                          ? 'text-command-amber'
                          : line.text.includes('ALL MODULES')
                            ? 'text-command-cyan'
                            : 'text-command-green/70'
                  }`}
                >
                  {line.text}
                </motion.div>
              ))}

              {/* Blinking cursor */}
              {visibleLines < bootLines.length && (
                <motion.span
                  className="inline-block w-2 h-4 bg-command-green"
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
                />
              )}
            </div>

            {/* Progress bar */}
            <div className="mt-6 h-[2px] bg-command-green/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-command-green"
                initial={{ width: '0%' }}
                animate={{ width: `${(visibleLines / bootLines.length) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Expanding pulse */}
      <AnimatePresence>
        {showPulse && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center z-20"
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="rounded-full border border-command-green/40"
              initial={{ width: 0, height: 0, opacity: 1 }}
              animate={{
                width: ['0px', '2000px'],
                height: ['0px', '2000px'],
                opacity: [1, 0],
                borderWidth: ['2px', '0px'],
              }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              style={{
                boxShadow: '0 0 60px rgba(0,255,157,0.3), inset 0 0 60px rgba(0,255,157,0.1)',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default BootSequence;
