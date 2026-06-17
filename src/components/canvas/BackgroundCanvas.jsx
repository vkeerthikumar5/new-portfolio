import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Environment, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

const LiquidChromeShape = () => {
  const meshRef = useRef();
  const materialRef = useRef();

  useFrame((state, delta) => {
    const scrollY = window.scrollY;
    const height = window.innerHeight;
    const progress = scrollY / height;
    const isMobile = window.innerWidth < 768;

    let targetPos = new THREE.Vector3();
    let targetScale = 1;
    let targetDistort = 0.4;
    let targetSpeed = 2;

    if (progress < 0.5) {
        // Hero - hidden so it starts at about
        targetPos.set(isMobile ? 0 : 2.5, isMobile ? -1 : 0, 0);
        targetScale = 0;
        targetDistort = 0.4;
        targetSpeed = 2;
    } else if (progress >= 0.5 && progress < 1.5) {
        // About
        targetPos.set(isMobile ? 0 : 2.5, isMobile ? -1.5 : -1, 0);
        targetScale = 0.9;
        targetDistort = 0.6;
        targetSpeed = 3;
    } else if (progress >= 1.5 && progress < 2.5) {
        // Experience
        targetPos.set(isMobile ? 0 : -3.0, isMobile ? -1.5 : 0, 0);
        targetScale = 1.1;
        targetDistort = 0.8;
        targetSpeed = 4;
    } else {
        // Projects
        targetPos.set(isMobile ? 0 : 0, isMobile ? 1 : 1.5, isMobile ? 0 : -1);
        targetScale = 0.7;
        targetDistort = 0.3;
        targetSpeed = 1;
    }

    if (meshRef.current) {
      meshRef.current.position.lerp(targetPos, 4 * delta);
      const currentScale = meshRef.current.scale.x;
      const nextScale = THREE.MathUtils.lerp(currentScale, targetScale, 4 * delta);
      meshRef.current.scale.set(nextScale, nextScale, nextScale);
    }

    if (materialRef.current) {
      materialRef.current.distort = THREE.MathUtils.lerp(materialRef.current.distort, targetDistort, 3 * delta);
      materialRef.current.speed = THREE.MathUtils.lerp(materialRef.current.speed, targetSpeed, 3 * delta);
    }
  });

  return (
    <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1.5, 64]} />
        <MeshDistortMaterial
          ref={materialRef}
          color="#000410"
          metalness={1.0}
          roughness={0.05}
          envMapIntensity={3.5}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
          transparent
          opacity={0.3}
        />
      </mesh>
    </Float>
  );
};

const BackgroundCanvas = () => {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none' }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 10]} intensity={1} />
        
        {/* The environment preset provides the stunning gradients that the liquid chrome reflects */}
        <Environment preset="sunset" />
        
        <LiquidChromeShape />

        {/* Elegant ambient floating particles giving minimal subtle depth */}
        <Sparkles count={400} scale={12} size={1} speed={0.4} opacity={0.3} color="#ffffff" />
      </Canvas>
    </div>
  );
};

export default BackgroundCanvas;
