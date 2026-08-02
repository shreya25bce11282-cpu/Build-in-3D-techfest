import React from 'react';
import { Canvas } from '@react-three/fiber';
import { EffectComposer, Bloom, ChromaticAberration, Noise, Vignette } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import Experience from './components/Experience';
import Overlay from './components/Overlay';

function App() {
  return (
    <>
      <div id="canvas-container">
        <Canvas camera={{ position: [0, 0, 20], fov: 60 }} dpr={[1, 2]}>
          <color attach="background" args={['#020205']} />
          <fog attach="fog" args={['#020205', 10, 40]} />
          
          <Experience />
          
          <EffectComposer disableNormalPass>
            <Bloom luminanceThreshold={0.1} mipmapBlur intensity={1.5} />
            <ChromaticAberration blendFunction={BlendFunction.NORMAL} offset={[0.002, 0.002]} />
            <Noise opacity={0.03} />
            <Vignette eskil={false} offset={0.1} darkness={1.1} />
          </EffectComposer>
        </Canvas>
      </div>
      <Overlay />
    </>
  );
}

export default App;
