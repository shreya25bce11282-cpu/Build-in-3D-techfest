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