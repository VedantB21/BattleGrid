import { create } from 'zustand';

export interface Threat {
  id: string;
  name: string;
  level: 'HIGH' | 'MEDIUM' | 'LOW';
  type: string;
  location: string;
  confidence: number;
}

interface AppState {
  currentScene: number;
  bootComplete: boolean;
  scrollProgress: number;
  activeThreats: Threat[];

  setCurrentScene: (scene: number) => void;
  setBootComplete: (complete: boolean) => void;
  setScrollProgress: (progress: number) => void;
  setActiveThreats: (threats: Threat[]) => void;
}

export const useAppStore = create<AppState>((set) => ({
  currentScene: 0,
  bootComplete: false,
  scrollProgress: 0,
  activeThreats: [
    { id: 'T-001', name: 'Convoy Alpha', level: 'HIGH', type: 'Armored Vehicle', location: 'Sector 7-G', confidence: 94 },
    { id: 'T-002', name: 'UAV Cluster', level: 'HIGH', type: 'Drone Swarm', location: 'Grid Ref 4420', confidence: 88 },
    { id: 'T-003', name: 'Signal Source', level: 'MEDIUM', type: 'Comm Intercept', location: 'Bearing 270°', confidence: 72 },
    { id: 'T-004', name: 'Infantry Unit', level: 'MEDIUM', type: 'Ground Force', location: 'Ridge Line B', confidence: 67 },
    { id: 'T-005', name: 'Supply Cache', level: 'LOW', type: 'Logistics', location: 'Compound Delta', confidence: 45 },
    { id: 'T-006', name: 'Recon Patrol', level: 'LOW', type: 'Surveillance', location: 'Checkpoint 3', confidence: 38 },
  ],

  setCurrentScene: (scene) => set({ currentScene: scene }),
  setBootComplete: (complete) => set({ bootComplete: complete }),
  setScrollProgress: (progress) => set({ scrollProgress: progress }),
  setActiveThreats: (threats) => set({ activeThreats: threats }),
}));
