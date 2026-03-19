import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import GlassPanel from '../components/ui/GlassPanel';

interface MapTarget {
  id: string;
  label: string;
  x: number;
  y: number;
  type: 'hostile' | 'friendly' | 'unknown';
  path?: { x: number; y: number }[];
}

const MAP_TARGETS: MapTarget[] = [
  {
    id: 'T1', label: 'CONVOY-α', x: 35, y: 40, type: 'hostile',
    path: [{ x: 35, y: 40 }, { x: 40, y: 38 }, { x: 45, y: 35 }, { x: 50, y: 33 }, { x: 55, y: 30 }],
  },
  {
    id: 'T2', label: 'UAV-SWARM', x: 60, y: 25, type: 'hostile',
    path: [{ x: 60, y: 25 }, { x: 58, y: 28 }, { x: 55, y: 32 }],
  },
  { id: 'F1', label: 'BASE-CMD', x: 20, y: 60, type: 'friendly' },
  { id: 'F2', label: 'OUTPOST-7', x: 70, y: 55, type: 'friendly' },
  { id: 'U1', label: 'SIGNAL-X', x: 48, y: 50, type: 'unknown' },
];

const RealtimeTracking: React.FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [visibleTargets, setVisibleTargets] = useState<string[]>([]);

  useEffect(() => {
    if (!isInView) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    MAP_TARGETS.forEach((target, idx) => {
      timers.push(
        setTimeout(() => {
          setVisibleTargets((prev) => [...prev, target.id]);
        }, 600 + idx * 400)
      );
    });
    return () => timers.forEach(clearTimeout);
  }, [isInView]);

  const getColor = (type: MapTarget['type']) => {
    switch (type) {
      case 'hostile': return '#ff2d2d';
      case 'friendly': return '#00ff9d';
      case 'unknown': return '#ffaa00';
    }
  };

  return (
    <section className="relative w-full h-screen bg-command-deeper overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 grid-bg opacity-15" />

      <motion.div
        className="relative z-10 w-full max-w-5xl px-4 md:px-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        onViewportEnter={() => setIsInView(true)}
      >
        {/* Title */}
        <motion.div
          className="text-center mb-6"
          initial={{ y: -20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="font-tactical text-2xl md:text-4xl text-command-green tracking-[0.15em] neon-text">
            OPERATIONAL MAP
          </h2>
          <p className="text-[10px] md:text-xs text-command-green/40 font-mono tracking-widest mt-1">
            REAL-TIME TRACKING • THEATER OF OPERATIONS
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-4">
          {/* Map panel */}
          <GlassPanel bright className="flex-1 aspect-[16/10] !p-0 relative overflow-hidden">
            <svg
              ref={svgRef}
              viewBox="0 0 100 70"
              className="w-full h-full"
              preserveAspectRatio="xMidYMid meet"
            >
              <defs>
                <radialGradient id="radarGrad">
                  <stop offset="0%" stopColor="#00ff9d" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#00ff9d" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Grid lines */}
              {Array.from({ length: 11 }, (_, i) => (
                <React.Fragment key={`g-${i}`}>
                  <line x1={i * 10} y1={0} x2={i * 10} y2={70} stroke="#00ff9d" strokeOpacity={0.06} strokeWidth={0.2} />
                  <line x1={0} y1={i * 7} x2={100} y2={i * 7} stroke="#00ff9d" strokeOpacity={0.06} strokeWidth={0.2} />
                </React.Fragment>
              ))}

              {/* Terrain contours */}
              <path d="M10,50 Q30,30 50,45 T90,35" fill="none" stroke="#00ff9d" strokeOpacity={0.08} strokeWidth={0.3} />
              <path d="M5,60 Q25,45 55,55 T95,45" fill="none" stroke="#00ff9d" strokeOpacity={0.06} strokeWidth={0.3} />

              {/* Radar sweep */}
              <g transform="translate(20,60)">
                <circle r="15" fill="url(#radarGrad)" />
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  values="0 20 60;360 20 60"
                  dur="4s"
                  repeatCount="indefinite"
                />
              </g>

              {/* Movement paths */}
              {MAP_TARGETS.filter((t) => t.path && visibleTargets.includes(t.id)).map((target) => (
                <React.Fragment key={`path-${target.id}`}>
                  <polyline
                    points={target.path!.map((p) => `${p.x},${p.y}`).join(' ')}
                    fill="none"
                    stroke={getColor(target.type)}
                    strokeWidth={0.4}
                    strokeDasharray="1,1"
                    opacity={0.5}
                  >
                    <animate
                      attributeName="stroke-dashoffset"
                      values="0;-10"
                      dur="2s"
                      repeatCount="indefinite"
                    />
                  </polyline>

                  {/* Trail dots */}
                  {target.path!.slice(0, -1).map((p, i) => (
                    <circle key={i} cx={p.x} cy={p.y} r={0.3}
                      fill={getColor(target.type)} opacity={0.3} />
                  ))}
                </React.Fragment>
              ))}

              {/* Target markers */}
              {MAP_TARGETS.filter((t) => visibleTargets.includes(t.id)).map((target) => (
                <g key={target.id}>
                  {/* Pulse ring */}
                  <circle cx={target.x} cy={target.y} r={0} fill="none"
                    stroke={getColor(target.type)} strokeWidth={0.3}>
                    <animate attributeName="r" values="0;3" dur="2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.6;0" dur="2s" repeatCount="indefinite" />
                  </circle>

                  {/* Marker dot */}
                  <circle cx={target.x} cy={target.y} r={0.8}
                    fill={getColor(target.type)} opacity={0.9} />

                  {/* Label */}
                  <text x={target.x + 2} y={target.y - 1.5}
                    fill={getColor(target.type)} fontSize="2"
                    fontFamily="monospace" opacity={0.8}>
                    {target.label}
                  </text>
                </g>
              ))}
            </svg>
          </GlassPanel>

          {/* Side panel */}
          <motion.div
            className="lg:w-64 space-y-3"
            initial={{ x: 40, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <GlassPanel className="!p-3">
              <div className="text-[9px] font-mono text-command-green/50 tracking-widest mb-2">LEGEND</div>
              <div className="space-y-1.5 text-[10px] font-mono">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-command-red" />
                  <span className="text-command-red/70">HOSTILE</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-command-green" />
                  <span className="text-command-green/70">FRIENDLY</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-command-amber" />
                  <span className="text-command-amber/70">UNKNOWN</span>
                </div>
              </div>
            </GlassPanel>

            <GlassPanel className="!p-3">
              <div className="text-[9px] font-mono text-command-green/50 tracking-widest mb-2">TRACKING STATUS</div>
              <div className="space-y-1.5">
                {MAP_TARGETS.filter((t) => visibleTargets.includes(t.id)).map((t) => (
                  <motion.div
                    key={t.id}
                    className="flex justify-between items-center text-[9px] font-mono"
                    initial={{ x: 10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <span style={{ color: getColor(t.type) }}>{t.label}</span>
                    <span className="text-command-green/40">ACTIVE</span>
                  </motion.div>
                ))}
              </div>
            </GlassPanel>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default RealtimeTracking;
