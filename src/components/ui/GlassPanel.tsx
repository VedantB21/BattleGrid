import React from 'react';
import { motion } from 'framer-motion';

interface GlassPanelProps {
  children: React.ReactNode;
  className?: string;
  bright?: boolean;
  animate?: boolean;
}

const GlassPanel: React.FC<GlassPanelProps> = ({ children, className = '', bright = false, animate = true }) => {
  const panelClass = bright ? 'glass-panel-bright' : 'glass-panel';

  if (!animate) {
    return <div className={`${panelClass} p-4 ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      className={`${panelClass} p-4 ${className}`}
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="corner-bracket tl" />
      <div className="corner-bracket tr" />
      <div className="corner-bracket bl" />
      <div className="corner-bracket br" />
      {children}
    </motion.div>
  );
};

export default GlassPanel;
