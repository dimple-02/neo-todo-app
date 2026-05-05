import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, Wireframe } from '@react-three/drei';

const FloatingShape = ({ position, rotation, speed, color, scale, type }) => {
  const meshRef = useRef();

  useFrame((state, delta) => {
    meshRef.current.rotation.x += delta * speed;
    meshRef.current.rotation.y += delta * speed * 0.5;
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef} position={position} rotation={rotation} scale={scale}>
        {type === 'icosahedron' ? (
          <icosahedronGeometry args={[1, 0]} />
        ) : type === 'torus' ? (
          <torusGeometry args={[1, 0.3, 16, 100]} />
        ) : (
          <octahedronGeometry args={[1, 0]} />
        )}
        <meshBasicMaterial color={color} wireframe transparent opacity={0.3} />
      </mesh>
    </Float>
  );
};

const Scene = () => {
  return (
    <>
      <ambientLight intensity={0.5} />
      <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
      
      <FloatingShape 
        type="icosahedron"
        position={[-5, 2, -10]} 
        rotation={[0, 0, 0]} 
        speed={0.2} 
        color="#00f3ff" 
        scale={2} 
      />
      
      <FloatingShape 
        type="octahedron"
        position={[6, -3, -15]} 
        rotation={[Math.PI / 4, 0, 0]} 
        speed={0.15} 
        color="#b026ff" 
        scale={3} 
      />
      
      <FloatingShape 
        type="torus"
        position={[-8, -4, -12]} 
        rotation={[0, Math.PI / 3, 0]} 
        speed={0.3} 
        color="#ff007f" 
        scale={1.5} 
      />

      <FloatingShape 
        type="icosahedron"
        position={[7, 5, -20]} 
        rotation={[0, 0, Math.PI / 4]} 
        speed={0.1} 
        color="#00ff66" 
        scale={2.5} 
      />
    </>
  );
};

const Background3D = () => {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none opacity-60">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
        <Scene />
      </Canvas>
      {/* Overlay gradient for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#05050a]/40 via-transparent to-[#05050a] pointer-events-none" />
    </div>
  );
};

export default Background3D;
