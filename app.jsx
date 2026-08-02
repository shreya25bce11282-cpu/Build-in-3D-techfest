import React, { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { EffectComposer, Bloom, ChromaticAberration, Noise, Vignette } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import Experience from './experience';
import Overlay from './overlay';
import Loader from './loader';
import NavDots from './navdots';

// Section ids drive both the camera path (experience.jsx) and the nav dots (navdots.jsx)
const SECTIONS = ['hero', 'about', 'events', 'speakers', 'register'];

function App() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Small viewport OR a touch-primary device (covers tablets in both orientations,
    // not just "narrow screen") gets the simplified mobile scene.
    const check = () => {
      const smallScreen = window.matchMedia('(max-width: 820px)').matches;
      const touchPrimary = window.matchMedia('(pointer: coarse)').matches;
      setIsMobile(smallScreen || touchPrimary);
    };
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <>
      <Loader />
      <div id="canvas-container">
        <Canvas camera={{ position: [0, 0, 20], fov: 60 }} dpr={isMobile ? [1, 1.5] : [1, 2]}>
          <color attach="background" args={['#020205']} />
          <fog attach="fog" args={['#020205', 10, 40]} />

          <Suspense fallback={null}>
            <Experience isMobile={isMobile} />
          </Suspense>

          {/* Post-processing is the most expensive part of the pipeline on phones,
              so mobile gets Bloom only — no chromatic aberration or grain pass. */}
          <EffectComposer disableNormalPass>
            <Bloom luminanceThreshold={0.1} mipmapBlur intensity={isMobile ? 1 : 1.5} />
            {!isMobile && <ChromaticAberration blendFunction={BlendFunction.NORMAL} offset={[0.002, 0.002]} />}
            {!isMobile && <Noise opacity={0.03} />}
            <Vignette eskil={false} offset={0.1} darkness={1.1} />
          </EffectComposer>
        </Canvas>
      </div>

      <NavDots sections={SECTIONS} />
      <Overlay />
    </>
  );
}

export default App;