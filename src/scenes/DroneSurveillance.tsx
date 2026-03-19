import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassPanel from '../components/ui/GlassPanel';

interface Detection {
  id: string;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  confidence: number;
}

const DETECTIONS: Detection[] = [
  { id: 'D1', label: 'VEHICLE-A', x: 25, y: 35, width: 18, height: 12, confidence: 96 },
  { id: 'D2', label: 'VEHICLE-B', x: 58, y: 48, width: 14, height: 10, confidence: 89 },
  { id: 'D3', label: 'INFANTRY', x: 72, y: 30, width: 8, height: 14, confidence: 78 },
];

const DroneSurveillance: React.FC = () => {
  const [activeDetections, setActiveDetections] = useState<Detection[]>([]);
  const [status, setStatus] = useState('SCANNING...');
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    if (!isInView) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    DETECTIONS.forEach((det, index) => {
      timers.push(
        setTimeout(() => {
          setActiveDetections((prev) => [...prev, det]);
          if (index === DETECTIONS.length - 1) {
            setTimeout(() => setStatus('TARGET ACQUIRED'), 500);
          }
        }, 1500 + index * 800)
      );
    });
    return () => timers.forEach(clearTimeout);
  }, [isInView]);

  return (
    <section className="relative w-full h-screen bg-command-deeper overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 grid-bg opacity-20" />

      <motion.div
        className="relative z-10 w-full max-w-5xl px-4 md:px-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        onViewportEnter={() => setIsInView(true)}
      >
        {/* Header */}
        <motion.div
          className="flex items-center justify-between mb-4"
          initial={{ y: -20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-3">
            <motion.div
              className="w-2 h-2 rounded-full bg-command-red"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
            <span className="text-xs font-mono text-command-green/60 tracking-widest">
              DRONE FEED // UAV-07 • ALT 2400m
            </span>
          </div>
          <span className="text-xs font-mono text-command-amber tracking-wider">
            {status}
          </span>
        </motion.div>

        {/* Video panel */}
        <GlassPanel bright className="relative aspect-video overflow-hidden !p-0">
          {/* Simulated drone video feed background */}
          <div className="absolute inset-0 bg-command-dark">
            {/* Terrain simulation */}
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  'linear-gradient(135deg, #0a1a0a 25%, #0d200d 25%, #0d200d 50%, #0a1a0a 50%, #0a1a0a 75%, #0d200d 75%)',
                backgroundSize: '40px 40px',
              }}
            />

            {/* Moving noise overlay */}
            <motion.div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E")`,
              }}
              animate={{ x: [0, -10, 5, 0], y: [0, 5, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
            />

            {/* Scanlines */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: 'repeating-linear-gradient(0deg, rgba(0,255,157,0.02) 0px, transparent 1px, transparent 3px)',
              }}
            />
          </div>

          {/* Crosshairs */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-command-green/10" />
            <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-command-green/10" />
            <svg className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 md:w-32 md:h-32">
              <circle cx="50%" cy="50%" r="30%" stroke="#00ff9d" strokeWidth="0.5" fill="none" opacity="0.3" />
              <circle cx="50%" cy="50%" r="15%" stroke="#00ff9d" strokeWidth="0.5" fill="none" opacity="0.2" />
            </svg>
          </div>

          {/* Detection bounding boxes */}
          <AnimatePresence>
            {activeDetections.map((det) => (
              <motion.div
                key={det.id}
                className="absolute border border-command-red"
                style={{
                  left: `${det.x}%`,
                  top: `${det.y}%`,
                  width: `${det.width}%`,
                  height: `${det.height}%`,
                }}
                initial={{ opacity: 0, scale: 1.5 }}
                animate={{
                  opacity: [0, 1, 0.7, 1],
                  scale: 1,
                  boxShadow: [
                    '0 0 0px rgba(255,45,45,0)',
                    '0 0 15px rgba(255,45,45,0.4)',
                    '0 0 5px rgba(255,45,45,0.2)',
                  ],
                }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
              >
                {/* Corner brackets */}
                <div className="absolute -top-px -left-px w-3 h-3 border-t-2 border-l-2 border-command-red" />
                <div className="absolute -top-px -right-px w-3 h-3 border-t-2 border-r-2 border-command-red" />
                <div className="absolute -bottom-px -left-px w-3 h-3 border-b-2 border-l-2 border-command-red" />
                <div className="absolute -bottom-px -right-px w-3 h-3 border-b-2 border-r-2 border-command-red" />

                {/* Label */}
                <motion.div
                  className="absolute -top-6 left-0 bg-command-red/80 px-2 py-0.5 text-[8px] md:text-[10px] font-mono text-white whitespace-nowrap"
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  {det.label} • {det.confidence}%
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Glitch overlay */}
          <motion.div
            className="absolute inset-0 bg-command-cyan/5 pointer-events-none"
            animate={{ opacity: [0, 0.08, 0, 0.03, 0] }}
            transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 4 }}
          />

          {/* HUD data */}
          <div className="absolute bottom-3 left-3 text-[8px] md:text-[10px] font-mono text-command-green/50 space-y-0.5">
            <div>HDG: 047° • SPD: 45 KTS</div>
            <div>LAT: 34.0522° • LON: -118.2437°</div>
            <div>ZOOM: 8.2x • REC ●</div>
          </div>

          <div className="absolute top-3 right-3 text-[8px] md:text-[10px] font-mono text-command-green/50">
            <motion.span
              className="text-command-red"
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              ● REC
            </motion.span>
          </div>
        </GlassPanel>

        {/* Status bar */}
        <motion.div
          className="flex justify-between items-center mt-3 text-[9px] md:text-[10px] font-mono text-command-green/40"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
        >
          <span>TRACKING ENABLED • {activeDetections.length} TARGETS IDENTIFIED</span>
          <span>FEED QUALITY: OPTIMAL</span>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default DroneSurveillance;
