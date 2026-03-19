import React, { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { motion } from 'framer-motion';
import { Html } from '@react-three/drei';

interface GraphNode {
  id: string;
  label: string;
  type: string;
  position: [number, number, number];
  connections: string[];
}

const NODES: GraphNode[] = [
  { id: 'N1', label: 'CMD HQ', type: 'Command', position: [0, 0, 0], connections: ['N2', 'N3', 'N5'] },
  { id: 'N2', label: 'SAT-NET', type: 'Satellite', position: [2, 1.5, -1], connections: ['N1', 'N4'] },
  { id: 'N3', label: 'DRONE-OPS', type: 'Drone', position: [-2, 1, 1], connections: ['N1', 'N6'] },
  { id: 'N4', label: 'SIGINT', type: 'Intelligence', position: [1.5, -1, 2], connections: ['N2', 'N7'] },
  { id: 'N5', label: 'AI-CORE', type: 'AI', position: [-1, 2, -1.5], connections: ['N1', 'N6', 'N7'] },
  { id: 'N6', label: 'SENSOR-GRID', type: 'Sensor', position: [-2.5, -0.5, -0.5], connections: ['N3', 'N5'] },
  { id: 'N7', label: 'THREAT-DB', type: 'Database', position: [1, -1.5, -1], connections: ['N4', 'N5'] },
];

const GraphNodeMesh: React.FC<{
  node: GraphNode;
  hoveredNode: string | null;
  setHoveredNode: (id: string | null) => void;
}> = ({ node, hoveredNode, setHoveredNode }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const isHovered = hoveredNode === node.id;

  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.elapsedTime;
      meshRef.current.position.y = node.position[1] + Math.sin(t * 0.5 + node.position[0]) * 0.1;
    }
  });

  return (
    <group position={node.position}>
      <mesh
        ref={meshRef}
        onPointerEnter={() => setHoveredNode(node.id)}
        onPointerLeave={() => setHoveredNode(null)}
      >
        <octahedronGeometry args={[isHovered ? 0.25 : 0.15, 0]} />
        <meshBasicMaterial
          color={isHovered ? '#00e5ff' : '#00ff9d'}
          transparent
          opacity={isHovered ? 1 : 0.7}
        />
      </mesh>

      {/* Glow */}
      <mesh>
        <sphereGeometry args={[isHovered ? 0.4 : 0.25, 16, 16]} />
        <meshBasicMaterial
          color={isHovered ? '#00e5ff' : '#00ff9d'}
          transparent
          opacity={0.05}
        />
      </mesh>

      {/* Label */}
      <Html
        position={[0, 0.4, 0]}
        center
        style={{ pointerEvents: 'none', whiteSpace: 'nowrap' }}
      >
        <div className={`text-[8px] font-mono tracking-wider px-1.5 py-0.5 rounded transition-all duration-300 ${
          isHovered
            ? 'text-command-cyan bg-command-dark/90 border border-command-cyan/30'
            : 'text-command-green/50'
        }`}>
          {node.label}
          {isHovered && (
            <div className="text-[7px] text-command-green/40 mt-0.5">{node.type}</div>
          )}
        </div>
      </Html>
    </group>
  );
};

const ConnectionEdges: React.FC = () => {
  const linesRef = useRef<THREE.LineSegments>(null);

  const positions = useMemo(() => {
    const posArr: number[] = [];
    const processed = new Set<string>();

    NODES.forEach((node) => {
      node.connections.forEach((connId) => {
        const key = [node.id, connId].sort().join('-');
        if (processed.has(key)) return;
        processed.add(key);

        const target = NODES.find((n) => n.id === connId);
        if (target) {
          posArr.push(...node.position, ...target.position);
        }
      });
    });

    return new Float32Array(posArr);
  }, []);

  useFrame((state) => {
    if (linesRef.current) {
      linesRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
    }
  });

  return (
    <lineSegments ref={linesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} count={positions.length / 3} />
      </bufferGeometry>
      <lineBasicMaterial color="#00ff9d" transparent opacity={0.15} />
    </lineSegments>
  );
};

const IntelligenceGraph: React.FC = () => {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  return (
    <section className="relative w-full h-screen bg-command-deeper overflow-hidden flex items-center justify-center">
      <div className="absolute inset-0 grid-bg opacity-10" />

      {/* Title */}
      <motion.div
        className="absolute top-16 left-0 right-0 text-center z-20"
        initial={{ y: -20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="font-tactical text-2xl md:text-4xl text-command-green tracking-[0.15em] neon-text">
          INTELLIGENCE GRAPH
        </h2>
        <p className="text-[10px] md:text-xs text-command-green/40 font-mono tracking-widest mt-1">
          NETWORK TOPOLOGY • REAL-TIME CONNECTIONS
        </p>
      </motion.div>

      {/* 3D Canvas */}
      <div className="absolute inset-0 z-10">
        <Canvas
          camera={{ position: [0, 0, 6], fov: 50 }}
          gl={{ antialias: true, alpha: true }}
          dpr={[1, 1.5]}
        >
          <ambientLight intensity={0.5} />
          <group>
            <ConnectionEdges />
            {NODES.map((node) => (
              <GraphNodeMesh
                key={node.id}
                node={node}
                hoveredNode={hoveredNode}
                setHoveredNode={setHoveredNode}
              />
            ))}
          </group>
        </Canvas>
      </div>

      {/* Info panel */}
      <motion.div
        className="absolute bottom-16 left-1/2 -translate-x-1/2 z-20"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 1, duration: 0.6 }}
      >
        <div className="glass-panel px-6 py-3 text-center">
          <span className="text-[9px] font-mono text-command-green/50 tracking-widest">
            {hoveredNode
              ? `NODE: ${NODES.find((n) => n.id === hoveredNode)?.label} • TYPE: ${NODES.find((n) => n.id === hoveredNode)?.type?.toUpperCase()}`
              : 'HOVER OVER NODES TO INSPECT • 7 NODES ACTIVE'}
          </span>
        </div>
      </motion.div>

      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none z-30"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(6,9,6,0.85) 100%)',
        }}
      />
    </section>
  );
};

export default IntelligenceGraph;
