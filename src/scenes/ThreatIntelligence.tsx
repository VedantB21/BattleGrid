import React from 'react';
import { motion } from 'framer-motion';
import GlassPanel from '../components/ui/GlassPanel';
import { useAppStore } from '../store';

const ThreatIntelligence: React.FC = () => {
  const { activeThreats } = useAppStore();

  const getThreatStyle = (level: string) => {
    switch (level) {
      case 'HIGH':
        return {
          bg: 'bg-command-red/10',
          border: 'border-command-red/30',
          text: 'text-command-red',
          glow: '0 0 10px rgba(255,45,45,0.2)',
          dot: 'bg-command-red',
        };
      case 'MEDIUM':
        return {
          bg: 'bg-command-amber/10',
          border: 'border-command-amber/30',
          text: 'text-command-amber',
          glow: '0 0 10px rgba(255,170,0,0.15)',
          dot: 'bg-command-amber',
        };
      default:
        return {
          bg: 'bg-command-green/10',
          border: 'border-command-green/20',
          text: 'text-command-green',
          glow: '0 0 8px rgba(0,255,157,0.1)',
          dot: 'bg-command-green',
        };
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
            THREAT INTELLIGENCE
          </h2>
          <p className="text-[10px] md:text-xs text-command-green/40 font-mono tracking-widest mt-1">
            ACTIVE THREAT ASSESSMENT • DYNAMIC ANALYSIS
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Radar visualization */}
          <motion.div
            className="lg:w-80 flex items-center justify-center"
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative w-56 h-56 md:w-64 md:h-64">
              <svg viewBox="0 0 200 200" className="w-full h-full">
                {/* Rings */}
                {[30, 60, 90].map((r) => (
                  <circle key={r} cx={100} cy={100} r={r}
                    fill="none" stroke="#00ff9d" strokeWidth={0.5} opacity={0.15} />
                ))}

                {/* Cross lines */}
                <line x1={100} y1={10} x2={100} y2={190} stroke="#00ff9d" strokeWidth={0.3} opacity={0.1} />
                <line x1={10} y1={100} x2={190} y2={100} stroke="#00ff9d" strokeWidth={0.3} opacity={0.1} />

                {/* Sweep line */}
                <line x1={100} y1={100} x2={100} y2={10} stroke="#00ff9d" strokeWidth={1} opacity={0.5}>
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    values="0 100 100;360 100 100"
                    dur="3s"
                    repeatCount="indefinite"
                  />
                </line>

                {/* Sweep gradient area */}
                <path d="M100,100 L100,10 A90,90 0 0,1 163.6,36.4 Z"
                  fill="#00ff9d" opacity={0.05}>
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    values="0 100 100;360 100 100"
                    dur="3s"
                    repeatCount="indefinite"
                  />
                </path>

                {/* Threat dots */}
                {activeThreats.map((threat, i) => {
                  const angle = (i / activeThreats.length) * Math.PI * 2;
                  const dist = threat.level === 'HIGH' ? 25 : threat.level === 'MEDIUM' ? 50 : 75;
                  const cx = 100 + Math.cos(angle) * dist;
                  const cy = 100 + Math.sin(angle) * dist;
                  const color = threat.level === 'HIGH' ? '#ff2d2d' : threat.level === 'MEDIUM' ? '#ffaa00' : '#00ff9d';

                  return (
                    <g key={threat.id}>
                      <circle cx={cx} cy={cy} r={0} fill="none" stroke={color} strokeWidth={0.5}>
                        <animate attributeName="r" values="0;8" dur="2s" repeatCount="indefinite" />
                        <animate attributeName="opacity" values="0.5;0" dur="2s" repeatCount="indefinite" />
                      </circle>
                      <circle cx={cx} cy={cy} r={3} fill={color} opacity={0.8} />
                    </g>
                  );
                })}
              </svg>
            </div>
          </motion.div>

          {/* Threat list */}
          <div className="flex-1 space-y-2">
            {activeThreats.map((threat, index) => {
              const style = getThreatStyle(threat.level);
              return (
                <motion.div
                  key={threat.id}
                  initial={{ x: 60, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                    type: 'spring',
                    stiffness: 100,
                  }}
                >
                  <GlassPanel
                    animate={false}
                    className={`!p-3 ${style.bg} border ${style.border} hover:scale-[1.01] transition-transform cursor-pointer`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <motion.div
                          className={`w-2 h-2 rounded-full ${style.dot}`}
                          animate={
                            threat.level === 'HIGH'
                              ? { scale: [1, 1.4, 1], opacity: [1, 0.5, 1] }
                              : threat.level === 'MEDIUM'
                                ? { opacity: [1, 0.6, 1] }
                                : {}
                          }
                          transition={{ duration: threat.level === 'HIGH' ? 1 : 2, repeat: Infinity }}
                        />
                        <div>
                          <div className={`text-xs font-mono font-bold ${style.text}`}>
                            {threat.name}
                          </div>
                          <div className="text-[9px] font-mono text-command-green/40 mt-0.5">
                            {threat.type} • {threat.location}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className={`text-[10px] font-mono font-bold ${style.text}`}>
                            {threat.level}
                          </div>
                          <div className="text-[8px] font-mono text-command-green/30">
                            CONF: {threat.confidence}%
                          </div>
                        </div>

                        {/* Mini confidence bar */}
                        <div className="w-16 h-1 bg-command-dark rounded-full overflow-hidden hidden md:block">
                          <motion.div
                            className={`h-full rounded-full`}
                            style={{ backgroundColor: getThreatStyle(threat.level).text.includes('red') ? '#ff2d2d' : getThreatStyle(threat.level).text.includes('amber') ? '#ffaa00' : '#00ff9d' }}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${threat.confidence}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
                          />
                        </div>
                      </div>
                    </div>
                  </GlassPanel>
                </motion.div>
              );
            })}

            {/* Summary */}
            <motion.div
              className="flex justify-between items-center pt-2 text-[9px] font-mono text-command-green/30 border-t border-command-green/10"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1 }}
            >
              <span>{activeThreats.length} ACTIVE THREATS MONITORED</span>
              <span>LAST UPDATE: LIVE</span>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default ThreatIntelligence;
