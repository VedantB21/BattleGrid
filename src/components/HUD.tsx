import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../store';

const HUD: React.FC = () => {
  const { bootComplete, currentScene } = useAppStore();
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toISOString().replace('T', ' ').slice(0, 19) + ' UTC');
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!bootComplete) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 pointer-events-none z-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
      >
        {/* Scanline overlay */}
        <div className="scanline-overlay" />

        {/* Corner brackets */}
        <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-command-green/40" />
        <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-command-green/40" />
        <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-command-green/40" />
        <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-command-green/40" />

        {/* Top bar */}
        <div className="absolute top-0 left-0 right-0 flex justify-between items-center px-16 py-3">
          <div className="flex items-center gap-3">
            <motion.div
              className="w-2 h-2 rounded-full bg-command-green"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
            <span className="text-[10px] font-mono text-command-green/60 tracking-[0.3em] uppercase">
              AEGIS Defense AI
            </span>
          </div>
          <div className="text-[10px] font-mono text-command-green/40 tracking-wider">
            {time}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="absolute bottom-0 left-0 right-0 flex justify-between items-center px-16 py-3">
          <div className="flex items-center gap-4">
            <StatusIndicator label="SYS" active />
            <StatusIndicator label="UPLINK" active />
            <StatusIndicator label="GPS" active />
            <StatusIndicator label="SAT" active={currentScene > 1} />
          </div>
          <div className="text-[10px] font-mono text-command-green/40 tracking-wider">
            SECTION {String(currentScene + 1).padStart(2, '0')} / 09
          </div>
        </div>

        {/* Left scanning line */}
        <motion.div
          className="absolute left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-command-green/20 to-transparent"
          animate={{ top: ['0%', '100%'] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        />

        {/* Side label */}
        <div className="absolute left-4 top-1/2 -translate-y-1/2 -rotate-90 origin-center">
          <span className="text-[8px] font-mono text-command-green/20 tracking-[0.5em] uppercase">
            classified // top secret
          </span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

const StatusIndicator: React.FC<{ label: string; active: boolean }> = ({ label, active }) => (
  <div className="flex items-center gap-1.5">
    <motion.div
      className={`w-1.5 h-1.5 rounded-full ${active ? 'bg-command-green' : 'bg-command-red'}`}
      animate={active ? { opacity: [0.5, 1, 0.5] } : {}}
      transition={{ duration: 3, repeat: Infinity }}
    />
    <span className={`text-[9px] font-mono tracking-wider ${active ? 'text-command-green/50' : 'text-command-red/50'}`}>
      {label}
    </span>
  </div>
);

export default HUD;
