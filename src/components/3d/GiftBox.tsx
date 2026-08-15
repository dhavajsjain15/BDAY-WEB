import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { GiftItem } from '../../types/birthday';
import { useBirthday } from '../../context/BirthdayContext';

interface GiftBoxProps {
  position: [number, number, number];
  giftData: GiftItem;
}

export const GiftBox: React.FC<GiftBoxProps> = ({ position, giftData }) => {
  const meshRef = useRef<THREE.Group>(null);
  const { openGift } = useBirthday();

  useFrame((state) => {
    if (meshRef.current) {
      const t = state.clock.getElapsedTime();
      meshRef.current.rotation.y = Math.sin(t * 0.8) * 0.15;
      meshRef.current.position.y = position[1] + Math.sin(t * 1.5) * 0.08;
    }
  });

  return (
    <group
      ref={meshRef}
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        openGift(giftData);
      }}
    >
      {/* Main Box Base */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.9, 0.7, 0.9]} />
        <meshStandardMaterial
          color={giftData.color}
          roughness={0.2}
          metalness={0.2}
        />
      </mesh>

      {/* Gift Lid */}
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[0.96, 0.18, 0.96]} />
        <meshStandardMaterial
          color={giftData.color}
          roughness={0.2}
          metalness={0.3}
        />
      </mesh>

      {/* Cross Ribbon X */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.94, 0.72, 0.16]} />
        <meshStandardMaterial color="#ffffff" metalness={0.5} roughness={0.1} />
      </mesh>
      {/* Cross Ribbon Z */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.16, 0.72, 0.94]} />
        <meshStandardMaterial color="#ffffff" metalness={0.5} roughness={0.1} />
      </mesh>

      {/* Decorative Ribbon Bow on Top */}
      <mesh position={[0, 0.55, 0]}>
        <torusGeometry args={[0.15, 0.05, 16, 32]} />
        <meshStandardMaterial color="#ffffff" metalness={0.5} roughness={0.1} />
      </mesh>
    </group>
  );
};
