import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { motion } from 'framer-motion';

const DataParticles: React.FC = () => {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 2000;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return arr;
  }, []);

  const velocities = useMemo(() => {
    const arr = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      arr[i] = Math.random() * 0.02 + 0.005;
    }
    return arr;
  }, []);

  useFrame(() => {
    if (!pointsRef.current) return;
    const pos = pointsRef.current.geometry.attributes.position;
    const arr = pos.array as Float32Array;
    for (let i = 0; i < count; i++) {
      arr[i * 3 + 1] -= velocities[i];
      if (arr[i * 3 + 1] < -5) arr[i * 3 + 1] = 5;
    }
    pos.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} count={count} />
      </bufferGeometry>
      <pointsMaterial color="#00ff9d" size={0.02} transparent opacity={0.6} sizeAttenuation />
    </points>
  );
};

const ConnectionLines: React.FC = () => {
  const lineRef = useRef<THREE.LineSegments>(null);

  const positions = useMemo(() => {
    const nodes = [
      [-3, 1, 0], [-1, 2, -1], [1, 0, 1], [3, 1.5, -0.5],
      [-2, -1, 0.5], [0, -2, -0.5], [2, -1, 0], [0, 1, 2],
    ];
    const lines: number[] = [];
    for (let i = 0; i < nodes.length - 1; i++) {
      lines.push(...nodes[i], ...nodes[i + 1]);
    }
    lines.push(...nodes[nodes.length - 1], ...nodes[0]);
    return new Float32Array(lines);
  }, []);

  useFrame((state) => {
    if (lineRef.current) {
      lineRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.2) * 0.2;
    }
  });

  return (
    <lineSegments ref={lineRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} count={positions.length / 3} />
      </bufferGeometry>
      <lineBasicMaterial color="#00e5ff" transparent opacity={0.3} />
    </lineSegments>
  );
};

const flowNodes = [
  { label: 'DRONE', x: 5, delay: 0 },
  { label: 'SATELLITE', x: 30, delay: 0.2 },
  { label: 'SENSOR', x: 55, delay: 0.4 },
  { label: 'AI ENGINE', x: 80, delay: 0.6 },
];

const DataStream: React.FC = () => {
  return (
    <section className="relative w-full h-screen bg-command-deeper overflow-hidden">
      <div className="absolute inset-0 grid-bg-dense opacity-20" />

      {/* 3D particles */}
      <div className="absolute inset-0">
        <Canvas camera={{ position: [0, 0, 6], fov: 50 }} gl={{ alpha: true }} dpr={[1, 1.5]}>
          <DataParticles />
          <ConnectionLines />
        </Canvas>
      </div>

      {/* Data flow pipeline */}
      <motion.div
        className="absolute bottom-20 md:bottom-32 left-0 right-0 z-10 px-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <div className="max-w-4xl mx-auto relative">
          {/* Connection line */}
          <motion.div
            className="absolute top-1/2 left-[5%] right-[5%] h-[1px] bg-gradient-to-r from-command-green/40 via-command-cyan/40 to-command-green/40"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, delay: 0.5 }}
            style={{ originX: 0 }}
          />

          {/* Animated packet */}
          <motion.div
            className="absolute top-1/2 -translate-y-1/2 w-2 h-2 bg-command-cyan rounded-full z-20"
            style={{ left: '5%', boxShadow: '0 0 10px #00e5ff, 0 0 20px #00e5ff' }}
            animate={{ left: ['5%', '95%'] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          />

          {/* Flow nodes */}
          <div className="flex justify-between items-center relative z-10">
            {flowNodes.map((node) => (
              <motion.div
                key={node.label}
                className="flex flex-col items-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: node.delay + 1 }}
              >
                <div className="w-10 h-10 md:w-14 md:h-14 rounded-full border border-command-green/40 flex items-center justify-center bg-command-dark/80 backdrop-blur-sm">
                  <motion.div
                    className="w-3 h-3 md:w-4 md:h-4 rounded-full bg-command-green/60"
                    animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 2, repeat: Infinity, delay: node.delay }}
                  />
                </div>
                <span className="mt-2 text-[8px] md:text-[10px] font-mono text-command-green/60 tracking-widest">
                  {node.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Title */}
      <motion.div
        className="absolute top-20 left-0 right-0 text-center z-10"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="font-tactical text-2xl md:text-4xl text-command-green tracking-[0.15em] neon-text">
          DATA STREAM
        </h2>
        <p className="text-[10px] md:text-xs text-command-green/40 font-mono tracking-widest mt-2">
          NEURAL NETWORK VISUALIZATION • LIVE FEED
        </p>
      </motion.div>

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none z-20"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 30%, rgba(6,9,6,0.9) 100%)',
        }}
      />
    </section>
  );
};

export default DataStream;
