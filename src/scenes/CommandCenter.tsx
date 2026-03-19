import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import GlassPanel from '../components/ui/GlassPanel';
import { useAppStore } from '../store';

/* Mini network graph canvas */
const MiniNetworkGraph: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth * 2;
    canvas.height = canvas.offsetHeight * 2;
    ctx.scale(2, 2);

    const w = canvas.offsetWidth;
    const h = canvas.offsetHeight;

    const nodes = Array.from({ length: 12 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
    }));

    let animId: number;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      /* connections */
      nodes.forEach((a, i) => {
        nodes.forEach((b, j) => {
          if (j <= i) return;
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 80) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(0,255,157,${(1 - dist / 80) * 0.2})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      /* nodes */
      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > w) n.vx *= -1;
        if (n.y < 0 || n.y > h) n.vy *= -1;

        ctx.beginPath();
        ctx.arc(n.x, n.y, 2, 0, Math.PI * 2);
        ctx.fillStyle = '#00ff9d';
        ctx.globalAlpha = 0.6;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => cancelAnimationFrame(animId);
  }, []);

  return <canvas ref={canvasRef} className="w-full h-full" />;
};

/* Mini tactical map */
const MiniMap: React.FC = () => (
  <svg viewBox="0 0 100 70" className="w-full h-full">
    {Array.from({ length: 6 }, (_, i) => (
      <React.Fragment key={i}>
        <line x1={i * 20} y1={0} x2={i * 20} y2={70} stroke="#00ff9d" strokeOpacity={0.06} strokeWidth={0.3} />
        <line x1={0} y1={i * 14} x2={100} y2={i * 14} stroke="#00ff9d" strokeOpacity={0.06} strokeWidth={0.3} />
      </React.Fragment>
    ))}
    <circle cx={35} cy={40} r={0} fill="none" stroke="#ff2d2d" strokeWidth={0.3}>
      <animate attributeName="r" values="0;6" dur="2s" repeatCount="indefinite" />
      <animate attributeName="opacity" values="0.5;0" dur="2s" repeatCount="indefinite" />
    </circle>
    <circle cx={35} cy={40} r={1.5} fill="#ff2d2d" opacity={0.8} />
    <text x={38} y={39} fill="#ff2d2d" fontSize="2.5" fontFamily="monospace" opacity={0.7}>CONV-α</text>

    <circle cx={60} cy={25} r={1.5} fill="#ff2d2d" opacity={0.7} />
    <text x={63} y={24} fill="#ff2d2d" fontSize="2.5" fontFamily="monospace" opacity={0.7}>UAV</text>

    <circle cx={20} cy={55} r={1.5} fill="#00ff9d" opacity={0.7} />
    <text x={23} y={54} fill="#00ff9d" fontSize="2.5" fontFamily="monospace" opacity={0.7}>CMD</text>

    <polyline points="35,40 42,37 50,33 58,28" fill="none" stroke="#ff2d2d" strokeWidth={0.4} strokeDasharray="1,1" opacity={0.5}>
      <animate attributeName="stroke-dashoffset" values="0;-10" dur="2s" repeatCount="indefinite" />
    </polyline>
  </svg>
);

const CommandCenter: React.FC = () => {
  const { activeThreats } = useAppStore();

  return (
    <section className="relative w-full min-h-screen bg-command-deeper overflow-hidden flex items-center justify-center py-16">
      <div className="absolute inset-0 grid-bg-dense opacity-10" />

      <motion.div
        className="relative z-10 w-full max-w-6xl px-4 md:px-6"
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
          <h2 className="font-tactical text-2xl md:text-5xl text-command-green tracking-[0.2em] neon-text">
            COMMAND CENTER
          </h2>
          <p className="text-[10px] md:text-xs text-command-green/40 font-mono tracking-widest mt-2">
            AEGIS INTEGRATED DEFENSE SYSTEM • ALL MODULES ONLINE
          </p>
        </motion.div>

        {/* Dashboard grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Map panel */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <GlassPanel bright animate={false} className="h-52 md:h-64 !p-2">
              <div className="flex items-center justify-between mb-1 px-2">
                <span className="text-[8px] font-mono text-command-green/50 tracking-widest">TACTICAL MAP</span>
                <motion.div
                  className="w-1.5 h-1.5 rounded-full bg-command-green"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>
              <div className="h-[calc(100%-20px)]">
                <MiniMap />
              </div>
            </GlassPanel>
          </motion.div>

          {/* Threat list panel */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <GlassPanel bright animate={false} className="h-52 md:h-64 !p-3 overflow-y-auto">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[8px] font-mono text-command-green/50 tracking-widest">ACTIVE THREATS</span>
                <span className="text-[8px] font-mono text-command-red/60">{activeThreats.filter((t) => t.level === 'HIGH').length} CRITICAL</span>
              </div>
              <div className="space-y-1.5">
                {activeThreats.map((threat) => (
                  <div key={threat.id} className="flex justify-between items-center text-[9px] font-mono py-1 border-b border-command-green/5">
                    <div className="flex items-center gap-2">
                      <div className={`w-1.5 h-1.5 rounded-full ${threat.level === 'HIGH' ? 'bg-command-red' : threat.level === 'MEDIUM' ? 'bg-command-amber' : 'bg-command-green'}`} />
                      <span className={threat.level === 'HIGH' ? 'text-command-red/80' : threat.level === 'MEDIUM' ? 'text-command-amber/80' : 'text-command-green/70'}>
                        {threat.name}
                      </span>
                    </div>
                    <span className="text-command-green/30">{threat.confidence}%</span>
                  </div>
                ))}
              </div>
            </GlassPanel>
          </motion.div>

          {/* Network graph */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <GlassPanel bright animate={false} className="h-52 md:h-64 !p-2">
              <div className="flex items-center justify-between mb-1 px-2">
                <span className="text-[8px] font-mono text-command-green/50 tracking-widest">NETWORK GRAPH</span>
                <span className="text-[8px] font-mono text-command-green/30">12 NODES</span>
              </div>
              <div className="h-[calc(100%-20px)]">
                <MiniNetworkGraph />
              </div>
            </GlassPanel>
          </motion.div>

          {/* Situation Report */}
          <motion.div
            className="md:col-span-2"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <GlassPanel bright animate={false} className="h-52 md:h-64 !p-3 overflow-y-auto">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[8px] font-mono text-command-green/50 tracking-widest">AI SITUATION REPORT</span>
                <span className="text-[8px] font-mono text-command-amber/50">PRIORITY: HIGH</span>
              </div>
              <div className="text-[10px] md:text-xs font-mono text-command-green/60 leading-relaxed space-y-2">
                <p>Convoy movement confirmed near Sector 7-G. Three armored vehicles heading NE at ~40 km/h.</p>
                <p>UAV Swarm detected at Grid Ref 4420. 8-12 units at 800m altitude maintaining formation.</p>
                <p className="text-command-red/70">⚠ Threat level elevated to BRAVO. Recommend countermeasure deployment.</p>
                <p className="text-command-cyan/60">AI Confidence: 94.2% — All sensor correlations validated.</p>
              </div>
            </GlassPanel>
          </motion.div>

          {/* System status */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            <GlassPanel bright animate={false} className="h-52 md:h-64 !p-3">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[8px] font-mono text-command-green/50 tracking-widest">SYSTEM STATUS</span>
              </div>
              <div className="space-y-3">
                {[
                  { label: 'AI CORE', status: 98 },
                  { label: 'SAT UPLINK', status: 95 },
                  { label: 'DRONE NET', status: 100 },
                  { label: 'SENSOR GRID', status: 92 },
                  { label: 'SIGINT', status: 87 },
                  { label: 'COMMS', status: 99 },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[9px] font-mono text-command-green/60">{item.label}</span>
                      <span className="text-[9px] font-mono text-command-green/40">{item.status}%</span>
                    </div>
                    <div className="h-1 bg-command-dark rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-command-green/60 rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${item.status}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.5 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </GlassPanel>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          className="mt-8 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
        >
          <div className="text-[10px] font-mono text-command-green/30 tracking-widest">
            AEGIS DEFENSE AI • INTEGRATED COMMAND SYSTEM • ALL MODULES OPERATIONAL
          </div>
          <div className="mt-2 text-[8px] font-mono text-command-green/15 tracking-widest">
            CLASSIFICATION: TOP SECRET // SCI // NOFORN
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default CommandCenter;
