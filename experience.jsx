import React, { useRef, useLayoutEffect, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles, Stars, Instance, Instances } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const QuantumCore = ({ coreRef }) => {
  const count = 150;
  const radius = 6;
  
  const rings = useMemo(() => {
    return new Array(count).fill().map((_, i) => {
      const p = (i / count) * Math.PI * 2;
      const x = Math.sin(p) * radius;
      const z = Math.cos(p) * radius;
      const y = (Math.random() - 0.5) * 15;
      return { position: [x, y, z], rotation: [Math.random() * Math.PI, Math.random() * Math.PI, 0] };
    });
  }, [count, radius]);

  return (
    <group ref={coreRef}>
      <Instances limit={count} range={count}>
        <torusGeometry args={[1.5, 0.02, 16, 100]} />
        <meshStandardMaterial color="#00ffcc" emissive="#00ffcc" emissiveIntensity={2} toneMapped={false} />
        {rings.map((props, i) => (
          <Instance key={i} {...props} scale={Math.random() * 0.5 + 0.5} />
        ))}
      </Instances>
      
      <mesh scale={2.5}>
        <icosahedronGeometry args={[1, 2]} />
        <meshStandardMaterial color="#ff007f" emissive="#ff007f" emissiveIntensity={3} wireframe toneMapped={false} />
      </mesh>
    </group>
  );
};

const Experience = () => {
  const { camera, pointer } = useThree();
  const sceneGroup = useRef();
  const coreRef = useRef();
  
  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".scroll-container",
          start: "top top",
          end: "bottom bottom",
          scrub: 1.5,
        }
      });

      // Reset camera
      camera.position.set(0, 0, 20);

      // Hero to About
      tl.to(camera.position, { z: 10, x: -4, ease: "power1.inOut" }, 0)
        .to(sceneGroup.current.rotation, { y: Math.PI / 2, ease: "power1.inOut" }, 0);
        
      // About to Events (Fly through)
      tl.to(camera.position, { z: -5, x: 4, y: 2, ease: "power2.inOut" }, 0.5)
        .to(sceneGroup.current.rotation, { y: Math.PI, x: Math.PI / 4, ease: "power2.inOut" }, 0.5);

      // Events to Register (Deep into the core)
      tl.to(camera.position, { z: -15, x: 0, y: 0, ease: "power2.inOut" }, 1)
        .to(sceneGroup.current.rotation, { y: Math.PI * 2, z: -Math.PI / 4, ease: "power2.inOut" }, 1);
    });
    return () => ctx.revert();
  }, [camera]);

  useFrame((state, delta) => {
    // Parallax mouse interaction
    const targetX = (pointer.x * 2);
    const targetY = (pointer.y * 2);
    
    sceneGroup.current.position.x += (targetX - sceneGroup.current.position.x) * 0.05;
    sceneGroup.current.position.y += (targetY - sceneGroup.current.position.y) * 0.05;

    if (coreRef.current) {
      coreRef.current.rotation.y += delta * 0.15;
      coreRef.current.rotation.x += delta * 0.08;
    }
  });

  return (
    <>
      <ambientLight intensity={0.1} />
      <directionalLight position={[10, 10, 5]} intensity={3} color="#00ffcc" />
      <directionalLight position={[-10, -10, -5]} intensity={3} color="#ff007f" />

      <group ref={sceneGroup}>
        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
          <QuantumCore coreRef={coreRef} />
        </Float>
        
        <Sparkles count={2500} scale={50} size={1.5} speed={0.3} opacity={0.6} color="#00ffcc" />
        <Sparkles count={1500} scale={40} size={2.5} speed={0.5} opacity={0.8} color="#ff007f" />
        <Stars radius={100} depth={50} count={6000} factor={5} saturation={1} fade speed={1.5} />
      </group>
    </>
  );
};

export default Experience;
