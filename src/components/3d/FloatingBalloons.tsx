import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { soundEffects } from '../../services/soundEffects';
import { ConfettiManager } from '../common/ConfettiManager';

interface BalloonProps {
  initialPos: [number, number, number];
  color: string;
  speed: number;
}

const SingleBalloon: React.FC<BalloonProps> = ({ initialPos, color, speed }) => {
  const meshRef = useRef<THREE.Group>(null);
  const [popped, setPopped] = useState(false);

  useFrame((state) => {
    if (meshRef.current && !popped) {
      const t = state.clock.getElapsedTime() * speed;
      meshRef.current.position.y = initialPos[1] + Math.sin(t) * 0.4;
      meshRef.current.position.x = initialPos[0] + Math.cos(t * 0.7) * 0.2;
      meshRef.current.rotation.z = Math.sin(t * 0.5) * 0.1;
    }
  });

  const handlePop = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    if (popped) return;
    setPopped(true);
    soundEffects.playPopSound();
    ConfettiManager.triggerPopBurst();
  };

  if (popped) return null;

  return (
    <group ref={meshRef} position={initialPos} onClick={handlePop}>
      {/* Main Balloon Sphere */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.75, 32, 32]} scale={[1, 1.25, 1]} />
        <meshStandardMaterial
          color={color}
          roughness={0.15}
          metalness={0.1}
        />
      </mesh>
      {/* Balloon Knot */}
      <mesh position={[0, -0.95, 0]}>
        <coneGeometry args={[0.08, 0.12, 16]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {/* Balloon String */}
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[new Float32Array([0, -0.95, 0, 0, -2.5, 0]), 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#ffffff" opacity={0.6} transparent />
      </line>
    </group>
  );
};

export const FloatingBalloons: React.FC = () => {
  const balloonsConfig: BalloonProps[] = [
    { initialPos: [-3.2, 1.2, -1], color: '#f43f5e', speed: 1.2 },
    { initialPos: [-2.5, 2.4, -2], color: '#3b82f6', speed: 0.9 },
    { initialPos: [2.8, 1.5, -1], color: '#ec4899', speed: 1.1 },
    { initialPos: [3.4, 2.6, -2], color: '#eab308', speed: 1.3 },
    { initialPos: [-4.0, 2.8, -3], color: '#8b5cf6', speed: 0.8 },
    { initialPos: [4.2, 0.8, -2], color: '#10b981', speed: 1.0 },
  ];

  return (
    <group>
      {balloonsConfig.map((b, i) => (
        <SingleBalloon key={`balloon-${i}`} {...b} />
      ))}
    </group>
  );
};
