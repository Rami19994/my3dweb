import React, { useRef, Suspense, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float, MeshDistortMaterial, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { usePortfolio } from '../context/PortfolioContext';

const DRAGON_URL = 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/DragonAttenuation/glTF-Binary/DragonAttenuation.glb';

const Dragon = ({ color, position, scale, distortSpeed, floatSpeed, lookAtMouse, globalMouse }) => {
  const { nodes } = useGLTF(DRAGON_URL);
  const groupRef = useRef();

  useFrame((_state, delta) => {
    if (groupRef.current) {
      if (lookAtMouse && globalMouse?.current) {
        const targetX = -(globalMouse.current.y * Math.PI) / 3;
        const targetY = (globalMouse.current.x * Math.PI) / 3;

        groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, targetX, 4, delta);
        groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, targetY, 4, delta);

        const targetPosX = globalMouse.current.x * 2;
        const targetPosY = globalMouse.current.y * 2;

        groupRef.current.position.x = THREE.MathUtils.damp(groupRef.current.position.x, targetPosX, 2, delta);
        groupRef.current.position.y = THREE.MathUtils.damp(groupRef.current.position.y, targetPosY, 2, delta);
      } else {
        groupRef.current.rotation.y += delta * 0.2;
      }
    }
  });

  const geometry = nodes.Dragon?.geometry;
  if (!geometry) return null;

  return (
    <Float speed={floatSpeed} rotationIntensity={1} floatIntensity={2}>
      <group position={position} scale={scale}>
        <group ref={groupRef}>
          <mesh geometry={geometry} rotation={[Math.PI / 2, 0, 0]} scale={0.5} position={[0, -1, 0]}>
            <MeshDistortMaterial
              color={color}
              attach="material"
              distort={0.3}
              speed={distortSpeed}
              roughness={0.2}
              metalness={0.8}
              wireframe
            />
          </mesh>
        </group>
      </group>
    </Float>
  );
};

useGLTF.preload(DRAGON_URL);

const Canvas3D = () => {
  const { settings } = usePortfolio();
  const globalMouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      globalMouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      globalMouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  if (settings?.site?.show3DBackground === false) {
    return null;
  }

  const primaryColor = settings?.site?.accentPrimary || '#00f0ff';
  const secondaryColor = settings?.site?.accentSecondary || '#7000ff';

  return (
    <div id="canvas-container">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color={primaryColor} />
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />

        <Suspense fallback={null}>
          <Dragon
            color={secondaryColor}
            position={[2, -1, -3]}
            scale={1.5}
            distortSpeed={2}
            floatSpeed={2}
            lookAtMouse={true}
            globalMouse={globalMouse}
          />
          <Dragon
            color={primaryColor}
            position={[-4, 1, -8]}
            scale={1}
            distortSpeed={3}
            floatSpeed={1.5}
            lookAtMouse={false}
            globalMouse={globalMouse}
          />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default Canvas3D;
