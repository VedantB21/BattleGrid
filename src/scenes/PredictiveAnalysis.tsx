import React from 'react';
import { motion } from 'framer-motion';
import GlassPanel from '../components/ui/GlassPanel';
import TypewriterText from '../components/ui/TypewriterText';

const pathPoints = [
  { x: 10, y: 60 }, { x: 20, y: 55 }, { x: 30, y: 48 },
  { x: 40, y: 45 }, { x: 50, y: 40 },
];

const predictedPoints = [
  { x: 50, y: 40 }, { x: 58, y: 36 }, { x: 65, y: 30 },
  { x: 72, y: 28 }, { x: 80, y: 22 }, { x: 90, y: 18 },
];

const PredictiveAnalysis: React.FC = () => {
  const currentPath = pathPoints.map((p) => `${p.x},${p.y}`).join(' ');
  const predictedPath = predictedPoints.map((p) => `${p.x},${p.y}`).join(' ');

  return (
    <section className="relative w-full h-screen bg-command-deeper overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 grid-bg opacity-15" />

      <motion.div
        className="relative z-10 w-full max-w-5xl px-4 md:px-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        {/* Title */}
        <motion.div
          className="text-center mb-8"
          initial={{ y: -20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-tactical text-2xl md:text-4xl text-command-green tracking-[0.15em] neon-text">
            PREDICTIVE ANALYSIS
          </h2>
          <p className="text-[10px] md:text-xs text-command-green/40 font-mono tracking-widest mt-1">
            AI TRAJECTORY PREDICTION ENGINE
          </p>
        </motion.div>

        <GlassPanel bright className="relative aspect-[2/1] !p-0 overflow-hidden">
          <svg viewBox="0 0 100 70" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
            {/* Grid */}
            {Array.from({ length: 11 }, (_, i) => (
              <React.Fragment key={`pg-${i}`}>
                <line x1={i * 10} y1={0} x2={i * 10} y2={70} stroke="#00ff9d" strokeOpacity={0.05} strokeWidth={0.2} />
                <line x1={0} y1={i * 7} x2={100} y2={i * 7} stroke="#00ff9d" strokeOpacity={0.05} strokeWidth={0.2} />
              </React.Fragment>
            ))}

            {/* Zone markers */}
            <rect x={60} y={15} width={35} height={20} fill="#ff2d2d" fillOpacity={0.03} stroke="#ff2d2d" strokeWidth={0.3} strokeDasharray="2,2" strokeOpacity={0.2} rx={1} />
            <text x={77.5} y={13} fill="#ff2d2d" fontSize="2" fontFamily="monospace" textAnchor="middle" opacity={0.4}>
              DANGER ZONE
            </text>

            {/* Current path - solid line */}
            <motion.polyline
              points={currentPath}
              fill="none"
              stroke="#00ff9d"
              strokeWidth={0.8}
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: 'easeInOut' }}
            />

            {/* Current path dots */}
            {pathPoints.map((p, i) => (
              <motion.circle
                key={`c-${i}`}
                cx={p.x} cy={p.y} r={0.8}
                fill="#00ff9d"
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.3, duration: 0.3 }}
              />
            ))}

            {/* Predicted path - dashed glowing line */}
            <motion.polyline
              points={predictedPath}
              fill="none"
              stroke="#00e5ff"
              strokeWidth={0.6}
              strokeDasharray="2,1.5"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.8 }}
              viewport={{ once: true }}
              transition={{ duration: 2, delay: 2, ease: 'easeInOut' }}
            />

            {/* Predicted path glow */}
            <motion.polyline
              points={predictedPath}
              fill="none"
              stroke="#00e5ff"
              strokeWidth={2}
              strokeDasharray="2,1.5"
              filter="blur(2px)"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.3 }}
              viewport={{ once: true }}
              transition={{ duration: 2, delay: 2, ease: 'easeInOut' }}
            />

            {/* Running dot on predicted path */}
            <motion.circle
              r={1}
              fill="#00e5ff"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: [0, 1, 1, 1, 1, 0] }}
              viewport={{ once: true }}
              transition={{ delay: 3.5, duration: 2 }}
            >
              <animateMotion
                path={`M${predictedPoints.map((p) => `${p.x},${p.y}`).join(' L')}`}
                dur="3s"
                begin="3.5s"
                fill="freeze"
              />
            </motion.circle>

            {/* Target marker at end */}
            <motion.g
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 4, duration: 0.5 }}
            >
              <circle cx={90} cy={18} r={0} fill="none" stroke="#ff2d2d" strokeWidth={0.3}>
                <animate attributeName="r" values="0;5" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.5;0" dur="2s" repeatCount="indefinite" />
              </circle>
              <text x={90} y={10} fill="#ff2d2d" fontSize="1.8" fontFamily="monospace" textAnchor="middle" opacity={0.6}>
                PREDICTED DESTINATION
              </text>
            </motion.g>

            {/* Legend */}
            <line x1={5} y1={65} x2={12} y2={65} stroke="#00ff9d" strokeWidth={0.6} />
            <text x={14} y={66} fill="#00ff9d" fontSize="1.8" fontFamily="monospace" opacity={0.5}>CONFIRMED PATH</text>

            <line x1={40} y1={65} x2={47} y2={65} stroke="#00e5ff" strokeWidth={0.6} strokeDasharray="1.5,1" />
            <text x={49} y={66} fill="#00e5ff" fontSize="1.8" fontFamily="monospace" opacity={0.5}>PREDICTED PATH</text>
          </svg>
        </GlassPanel>

        {/* Prediction text */}
        <motion.div
          className="mt-6 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 3, duration: 1 }}
        >
          <TypewriterText
            text="Predicting enemy trajectory... Convoy heading northeast toward Sector 7-G. Estimated arrival: 0400 hours. Threat probability increasing."
            speed={120}
            delay={3500}
            className="text-xs md:text-sm font-mono text-command-cyan/70"
            wordByWord
          />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default PredictiveAnalysis;
