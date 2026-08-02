import React, { useRef, useLayoutEffect, useMemo, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, Sparkles, Stars, Instance, Instances, Grid } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// ── The central "Quantum Core" — a wireframe icosahedron wrapped in glowing rings ──
// `simple` drops the ring count hard and skips the Float wrapper for phones.
const QuantumCore = ({ coreRef, onPulse, simple }) => {
  const count = simple ? 30 : 150;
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
        <torusGeometry args={[1.5, 0.02, 16, simple ? 40 : 100]} />
        <meshStandardMaterial color="#00ffcc" emissive="#00ffcc" emissiveIntensity={2} toneMapped={false} />
        {rings.map((props, i) => (
          <Instance key={i} {...props} scale={Math.random() * 0.5 + 0.5} />
        ))}
      </Instances>

      {/* Clicking/tapping the core fires a visual "pulse" — works with touch too, since
          R3F pointer events map to both mouse and touch input automatically. */}
      <mesh
        scale={2.5}
        onClick={(e) => { e.stopPropagation(); onPulse(); }}
        onPointerOver={() => (document.body.style.cursor = 'pointer')}
        onPointerOut={() => (document.body.style.cursor = 'auto')}
      >
        <icosahedronGeometry args={[1, simple ? 1 : 2]} />
        <meshStandardMaterial color="#ff007f" emissive="#ff007f" emissiveIntensity={3} wireframe toneMapped={false} />
      </mesh>
    </group>
  );
};

// ── Orbiting "event" satellites — desktop only (skipped entirely on mobile) ──
const Satellites = () => {
  const groupRef = useRef();
  const items = useMemo(() => {
    const n = 8;
    return new Array(n).fill().map((_, i) => ({
      angle: (i / n) * Math.PI * 2,
      radius: 9 + Math.random() * 3,
      speed: 0.1 + Math.random() * 0.15,
      yOffset: (Math.random() - 0.5) * 6,
      color: i % 2 === 0 ? '#00ffcc' : '#ff007f',
    }));
  }, []);

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    groupRef.current.children.forEach((mesh, i) => {
      const item = items[i];
      item.angle += delta * item.speed;
      mesh.position.set(Math.cos(item.angle) * item.radius, item.yOffset, Math.sin(item.angle) * item.radius);
      mesh.rotation.x += delta * 0.6;
      mesh.rotation.y += delta * 0.4;
    });
  });

  return (
    <group ref={groupRef}>
      {items.map((item, i) => (
        <mesh key={i} position={[Math.cos(item.angle) * item.radius, item.yOffset, Math.sin(item.angle) * item.radius]}>
          <octahedronGeometry args={[0.4, 0]} />
          <meshStandardMaterial color={item.color} emissive={item.color} emissiveIntensity={2.5} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
};

const Experience = ({ isMobile = false }) => {
  const { camera, pointer } = useThree();
  const sceneGroup = useRef();
  const coreRef = useRef();
  const [reduceMotion] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  // Fires a quick "shockwave" scale/emissive burst on the core when tapped/clicked
  const handlePulse = () => {
    if (!coreRef.current) return;
    gsap.fromTo(
      coreRef.current.scale,
      { x: 1, y: 1, z: 1 },
      { x: 1.25, y: 1.25, z: 1.25, duration: 0.25, ease: 'power2.out', yoyo: true, repeat: 1 }
    );
  };

  useLayoutEffect(() => {
    if (reduceMotion) return; // respect user preference — skip the camera flight entirely

    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.scroll-container',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.5,
        },
      });

      camera.position.set(0, 0, 20);

      if (isMobile) {
        // MOBILE PATH: a straight dolly through the core, no group rotation and no
        // x/y drift. Cheaper to compute and easier to follow on a small screen.
        const zSteps = [12, 4, -4, -10, -16];
        const step = 1 / zSteps.length;
        zSteps.forEach((z, i) => {
          tl.to(camera.position, { z, ease: 'power2.inOut' }, i * step);
        });
      } else {
        // DESKTOP PATH: full fly-through with rotation, spread across 5 keyframes
        // that scale to however many sections exist in Overlay.jsx.
        const path = [
          { z: 14, x: -3, y: 0, ry: Math.PI / 6 },
          { z: 8, x: -5, y: 1, ry: Math.PI / 2 },
          { z: 0, x: 4, y: 2, ry: Math.PI, rx: Math.PI / 5 },
          { z: -8, x: -3, y: -1, ry: (3 * Math.PI) / 2, rx: -Math.PI / 6 },
          { z: -15, x: 0, y: 0, ry: Math.PI * 2, rz: -Math.PI / 4 },
        ];
        const step = 1 / path.length;
        path.forEach((kf, i) => {
          const t = i * step;
          tl.to(camera.position, { z: kf.z, x: kf.x, y: kf.y, ease: 'power2.inOut' }, t)
            .to(sceneGroup.current.rotation, { y: kf.ry, x: kf.rx || 0, z: kf.rz || 0, ease: 'power2.inOut' }, t);
        });
      }
    });
    return () => ctx.revert();
  }, [camera, reduceMotion, isMobile]);

  useFrame((state, delta) => {
    // Cursor parallax — desktop only. On mobile the pointer coords jump around
    // during scroll/touch and it fights the dolly camera, so we skip it there.
    if (!isMobile) {
      const targetX = pointer.x * 2;
      const targetY = pointer.y * 2;
      sceneGroup.current.position.x += (targetX - sceneGroup.current.position.x) * 0.05;
      sceneGroup.current.position.y += (targetY - sceneGroup.current.position.y) * 0.05;
    }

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
        {isMobile ? (
          // ── Simplified mobile scene: core + light sparkle dust only ──
          <QuantumCore coreRef={coreRef} onPulse={handlePulse} simple />
        ) : (
          // ── Full desktop scene ──
          <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
            <QuantumCore coreRef={coreRef} onPulse={handlePulse} simple={false} />
          </Float>
        )}

        {!isMobile && <Satellites />}

        {!isMobile && (
          <Grid
            position={[0, -8, 0]}
            args={[60, 60]}
            cellColor="#0a2a2a"
            sectionColor="#00ffcc"
            sectionThickness={1}
            fadeDistance={40}
            fadeStrength={2}
            infiniteGrid
          />
        )}

        <Sparkles count={isMobile ? 400 : 2500} scale={50} size={1.5} speed={0.3} opacity={0.6} color="#00ffcc" />
        {!isMobile && <Sparkles count={1500} scale={40} size={2.5} speed={0.5} opacity={0.8} color="#ff007f" />}
        <Stars radius={100} depth={50} count={isMobile ? 1200 : 6000} factor={5} saturation={1} fade speed={1.5} />
      </group>
    </>
  );
};

export default Experience;