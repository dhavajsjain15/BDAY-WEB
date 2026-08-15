import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { BirthdayCake } from './BirthdayCake';
import { FloatingBalloons } from './FloatingBalloons';
import { GiftBox } from './GiftBox';
import { ParticleField } from './ParticleField';
import { Fireworks } from './Fireworks';
import { useBirthday } from '../../context/BirthdayContext';

export const BirthdayScene: React.FC = () => {
  const { gifts } = useBirthday();

  const giftPositions: [number, number, number][] = [
    [-1.6, -0.65, 1.2],
    [1.6, -0.65, 1.1],
    [0, -0.65, 1.8],
  ];

  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 2.5, 6.5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 8, 5]} intensity={1.2} castShadow />
        <directionalLight position={[-5, 5, -5]} intensity={0.4} color="#a855f7" />
        <pointLight position={[0, 4, 0]} intensity={1.5} color="#fbbf24" />

        <Suspense fallback={null}>
          <ParticleField />
          <BirthdayCake />
          <FloatingBalloons />
          <Fireworks />

          {gifts.map((gift, i) => (
            <GiftBox
              key={gift.id}
              position={giftPositions[i % giftPositions.length]}
              giftData={gift}
            />
          ))}

          {/* Reflective Stage Floor */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.9, 0]}>
            <planeGeometry args={[30, 30]} />
            <meshStandardMaterial color="#0f172a" roughness={0.4} metalness={0.6} />
          </mesh>
        </Suspense>

        <OrbitControls
          enableZoom={true}
          maxPolarAngle={Math.PI / 2 - 0.05}
          minDistance={3.5}
          maxDistance={12}
          autoRotate={false}
          autoRotateSpeed={0.5}
        />
      </Canvas>
    </div>
  );
};
