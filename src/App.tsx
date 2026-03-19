import React, { Suspense, lazy, useEffect, useRef } from 'react';
import { AnimatePresence, motion, useScroll } from 'framer-motion';
import { useAppStore } from './store';
import HUD from './components/HUD';
import BootSequence from './scenes/BootSequence';

/* Lazy load heavy scenes */
const EarthView = lazy(() => import('./scenes/EarthView'));
const DataStream = lazy(() => import('./scenes/DataStream'));
const DroneSurveillance = lazy(() => import('./scenes/DroneSurveillance'));
const RealtimeTracking = lazy(() => import('./scenes/RealtimeTracking'));
const ThreatIntelligence = lazy(() => import('./scenes/ThreatIntelligence'));
const PredictiveAnalysis = lazy(() => import('./scenes/PredictiveAnalysis'));
const IntelligenceGraph = lazy(() => import('./scenes/IntelligenceGraph'));
const SituationReport = lazy(() => import('./scenes/SituationReport'));
const CommandCenter = lazy(() => import('./scenes/CommandCenter'));

const SceneLoader: React.FC = () => (
  <div className="w-full h-screen flex items-center justify-center bg-command-deeper">
    <motion.div
      className="flex flex-col items-center gap-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <motion.div
        className="w-8 h-8 border-2 border-command-green/30 border-t-command-green rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      />
      <span className="text-[10px] font-mono text-command-green/40 tracking-widest">
        LOADING MODULE...
      </span>
    </motion.div>
  </div>
);

const App: React.FC = () => {
  const { bootComplete, setCurrentScene } = useAppStore();
  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ container: scrollRef });

  /* Track current scene based on scroll */
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (v) => {
      /* 9 scroll-driven sections after boot (EarthView through CommandCenter) */
      const totalSections = 9;
      const sceneIndex = Math.min(totalSections - 1, Math.floor(v * totalSections));
      setCurrentScene(sceneIndex);
    });
    return () => unsubscribe();
  }, [scrollYProgress, setCurrentScene]);

  return (
    <div className="relative bg-command-deeper min-h-screen">
      <AnimatePresence mode="wait">
        {!bootComplete ? (
          <motion.div key="boot" exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
            <BootSequence />
          </motion.div>
        ) : (
          <motion.div
            key="main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <HUD />
            <div ref={scrollRef} className="h-screen overflow-y-auto scroll-smooth">
              <Suspense fallback={<SceneLoader />}>
                <EarthView />
              </Suspense>
              <Suspense fallback={<SceneLoader />}>
                <DataStream />
              </Suspense>
              <Suspense fallback={<SceneLoader />}>
                <DroneSurveillance />
              </Suspense>
              <Suspense fallback={<SceneLoader />}>
                <RealtimeTracking />
              </Suspense>
              <Suspense fallback={<SceneLoader />}>
                <ThreatIntelligence />
              </Suspense>
              <Suspense fallback={<SceneLoader />}>
                <PredictiveAnalysis />
              </Suspense>
              <Suspense fallback={<SceneLoader />}>
                <IntelligenceGraph />
              </Suspense>
              <Suspense fallback={<SceneLoader />}>
                <SituationReport />
              </Suspense>
              <Suspense fallback={<SceneLoader />}>
                <CommandCenter />
              </Suspense>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
