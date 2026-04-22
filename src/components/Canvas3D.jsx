import React, { useRef, Suspense, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars, Float, MeshDistortMaterial, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

const DRAGON_URL = 'https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/DragonAttenuation/glTF-Binary/DragonAttenuation.glb';

const Dragon = ({ color, position, scale, distortSpeed, floatSpeed, lookAtMouse, globalMouse }) => {
  const { nodes } = useGLTF(DRAGON_URL);
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (groupRef.current) {
      if (lookAtMouse && globalMouse?.current) {
        // Calculate target rotation based on the global mouse pointer
        const targetX = -(globalMouse.current.y * Math.PI) / 3;
        const targetY = (globalMouse.current.x * Math.PI) / 3;
        
        // Smoothly interpolate current rotation to target rotation
        groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, targetX, 4, delta);
        groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, targetY, 4, delta);

        // Also make the dragon physically move towards the mouse slightly
        const targetPosX = (globalMouse.current.x * 2);
        const targetPosY = (globalMouse.current.y * 2);
        
        groupRef.current.position.x = THREE.MathUtils.damp(groupRef.current.position.x, targetPosX, 2, delta);
        groupRef.current.position.y = THREE.MathUtils.damp(groupRef.current.position.y, targetPosY, 2, delta);

      } else {
        // Just rotate slowly on its own if not looking at mouse
        groupRef.current.rotation.y += delta * 0.2;
      }
    }
  });

  // Extract the specific Dragon geometry, ignoring the Cloth_Backdrop
  const geometry = nodes.Dragon?.geometry;

  if (!geometry) return null;

  return (
    <Float speed={floatSpeed} rotationIntensity={1} floatIntensity={2}>
      <group position={position} scale={scale}>
        <group ref={groupRef}>
          {/* Apply the base rotation from the original GLTF so it stands upright */}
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

// Preload the model so it loads faster
useGLTF.preload(DRAGON_URL);

const Canvas3D = () => {
  const globalMouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      globalMouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      globalMouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div id="canvas-container">
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, -5]} intensity={0.5} color="#00f0ff" />
        <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
        
        <Suspense fallback={null}>
          {/* Main dragon that interacts with mouse */}
          <Dragon 
            color="#7000ff" 
            position={[2, -1, -3]} 
            scale={1.5} 
            distortSpeed={2} 
            floatSpeed={2} 
            lookAtMouse={true} 
            globalMouse={globalMouse}
          />
          {/* Secondary background dragon */}
          <Dragon 
            color="#00f0ff" 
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

