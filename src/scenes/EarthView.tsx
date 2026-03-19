import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';

const GlobeWireframe: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const pointsRef = useRef<THREE.Points>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.15;
    }
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.15;
    }
  });

  /* data points scattered on sphere surface */
  const dataPoints = useMemo(() => {
    const positions = new Float32Array(200 * 3);
    for (let i = 0; i < 200; i++) {
      const phi = Math.acos(2 * Math.random() - 1);
      const theta = Math.random() * Math.PI * 2;
      const r = 2.02;
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    return positions;
  }, []);

  return (
    <group>
      {/* Wireframe globe */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[2, 3]} />
        <meshBasicMaterial
          color="#00ff9d"
          wireframe
          transparent
          opacity={0.15}
        />
      </mesh>

      {/* Inner glow sphere */}
      <mesh>
        <sphereGeometry args={[1.95, 32, 32]} />
        <meshBasicMaterial
          color="#00ff9d"
          transparent
          opacity={0.02}
        />
      </mesh>

      {/* Data points */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[dataPoints, 3]}
            count={200}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#00ff9d"
          size={0.03}
          transparent
          opacity={0.8}
          sizeAttenuation
        />
      </points>

      {/* Radar sweep ring */}
      <RadarSweep />
    </group>
  );
};

const RadarSweep: React.FC = () => {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (ringRef.current) {
      ringRef.current.rotation.z += delta * 0.8;
    }
  });

  return (
    <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
      <ringGeometry args={[2.1, 2.15, 64, 1, 0, Math.PI / 3]} />
      <meshBasicMaterial color="#00ff9d" transparent opacity={0.4} side={THREE.DoubleSide} />
    </mesh>
  );
};

const EarthView: React.FC = () => {
  return (
    <section className="relative w-full h-screen bg-command-deeper overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      {/* 3D Canvas */}
      <div className="absolute inset-0">
        <Canvas
          camera={{ position: [0, 0, 5], fov: 50 }}
          gl={{ antialias: true, alpha: true }}
          dpr={[1, 2]}
        >
          <ambientLight intensity={0.1} />
          <GlobeWireframe />
          <Stars radius={50} depth={50} count={1500} factor={3} saturation={0} fade speed={1} />
        </Canvas>
      </div>

      {/* Overlay text */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <motion.h2
          className="font-tactical text-3xl md:text-5xl text-command-green tracking-[0.2em] mb-4 neon-text"
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          GLOBAL DEFENSE GRID
        </motion.h2>
        <motion.p
          className="text-xs md:text-sm text-command-green/50 font-mono tracking-widest"
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          REAL-TIME OPERATIONAL AWARENESS • ALL SECTORS ACTIVE
        </motion.p>

        {/* Status boxes */}
        <motion.div
          className="flex gap-6 mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1.6 }}
        >
          {[
            { label: 'SATELLITES', value: '24' },
            { label: 'DRONES', value: '156' },
            { label: 'SENSORS', value: '4,892' },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <div className="text-lg md:text-2xl font-tactical text-command-cyan neon-text-cyan">
                {item.value}
              </div>
              <div className="text-[8px] md:text-[10px] font-mono text-command-green/40 tracking-widest mt-1">
                {item.label}
              </div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none z-20"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(6,9,6,0.8) 100%)',
        }}
      />
    </section>
  );
};

export default EarthView;
