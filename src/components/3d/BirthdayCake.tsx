import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useBirthday } from '../../context/BirthdayContext';

export const BirthdayCake: React.FC = () => {
  const { isCandleBlown, blowCandles } = useBirthday();
  const groupRef = useRef<THREE.Group>(null);
  const flame1Ref = useRef<THREE.Mesh>(null);
  const flame2Ref = useRef<THREE.Mesh>(null);
  const flame3Ref = useRef<THREE.Mesh>(null);
  const smokeRef = useRef<THREE.Points>(null);

  // Animate cake gentle rotation and flame flickering
  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.3;
    }

    const t = state.clock.getElapsedTime();
    if (!isCandleBlown) {
      if (flame1Ref.current) {
        flame1Ref.current.scale.set(1 + Math.sin(t * 12) * 0.15, 1 + Math.cos(t * 15) * 0.2, 1);
      }
      if (flame2Ref.current) {
        flame2Ref.current.scale.set(1 + Math.cos(t * 14) * 0.15, 1 + Math.sin(t * 11) * 0.2, 1);
      }
      if (flame3Ref.current) {
        flame3Ref.current.scale.set(1 + Math.sin(t * 10) * 0.15, 1 + Math.cos(t * 13) * 0.2, 1);
      }
    } else if (smokeRef.current) {
      // Animate rising smoke particles when blown out
      const positions = smokeRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 1; i < positions.length; i += 3) {
        positions[i] += delta * 1.5;
        if (positions[i] > 3) {
          positions[i] = 1.2;
        }
      }
      smokeRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  // Create smoke particle coordinates
  const smokePositions = React.useMemo(() => {
    const pos = new Float32Array(90);
    for (let i = 0; i < 30; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 0.8;
      pos[i * 3 + 1] = 1.2 + Math.random() * 0.5;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 0.8;
    }
    return pos;
  }, []);

  return (
    <group ref={groupRef} position={[0, -0.8, 0]} onClick={blowCandles}>
      {/* Cake Stand / Base */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[2.2, 2.5, 0.2, 32]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, -0.2, 0]}>
        <cylinderGeometry args={[0.4, 0.8, 0.3, 32]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Tier 1 - Bottom Cake Layer */}
      <mesh position={[0, 0.45, 0]}>
        <cylinderGeometry args={[1.8, 1.8, 0.7, 32]} />
        <meshStandardMaterial color="#ec4899" roughness={0.3} />
      </mesh>
      {/* Tier 1 Frosting Trim */}
      <mesh position={[0, 0.8, 0]}>
        <torusGeometry args={[1.82, 0.08, 16, 32]} />
        <meshStandardMaterial color="#ffffff" roughness={0.1} />
      </mesh>

      {/* Tier 2 - Top Cake Layer */}
      <mesh position={[0, 1.05, 0]}>
        <cylinderGeometry args={[1.2, 1.2, 0.6, 32]} />
        <meshStandardMaterial color="#f472b6" roughness={0.3} />
      </mesh>
      {/* Tier 2 Cream Drips / Trim */}
      <mesh position={[0, 1.35, 0]}>
        <torusGeometry args={[1.22, 0.07, 16, 32]} />
        <meshStandardMaterial color="#ffffff" roughness={0.1} />
      </mesh>

      {/* Decorative Toppings / Strawberries */}
      {[-0.6, 0, 0.6].map((x, i) => (
        <mesh key={`top-${i}`} position={[x * 1.2, 1.4, Math.sin(i) * 0.5]}>
          <sphereGeometry args={[0.12, 16, 16]} />
          <meshStandardMaterial color="#ef4444" roughness={0.2} />
        </mesh>
      ))}

      {/* Birthday Candles & Flames */}
      {[
        { x: -0.4, z: 0.1, ref: flame1Ref },
        { x: 0, z: -0.3, ref: flame2Ref },
        { x: 0.4, z: 0.1, ref: flame3Ref },
      ].map((c, i) => (
        <group key={`candle-${i}`} position={[c.x, 1.6, c.z]}>
          {/* Candle Body */}
          <mesh position={[0, 0, 0]}>
            <cylinderGeometry args={[0.04, 0.04, 0.4, 16]} />
            <meshStandardMaterial color={i % 2 === 0 ? '#3b82f6' : '#eab308'} />
          </mesh>
          {/* Candle Wick */}
          <mesh position={[0, 0.22, 0]}>
            <cylinderGeometry args={[0.008, 0.008, 0.06, 8]} />
            <meshStandardMaterial color="#1e293b" />
          </mesh>

          {/* Candle Flame Light & Mesh (If not blown out) */}
          {!isCandleBlown ? (
            <group position={[0, 0.32, 0]}>
              <mesh ref={c.ref}>
                <sphereGeometry args={[0.07, 16, 16]} scale={[1, 1.8, 1]} />
                <meshBasicMaterial color="#ffaa00" />
              </mesh>
              {/* Inner Flame Core */}
              <mesh scale={[0.5, 0.9, 0.5]}>
                <sphereGeometry args={[0.07, 16, 16]} />
                <meshBasicMaterial color="#ffffff" />
              </mesh>
              {/* Point Light from candle flame */}
              <pointLight color="#ff8800" intensity={2.5} distance={3} />
            </group>
          ) : null}
        </group>
      ))}

      {/* Rising Smoke Particles when candles are blown out */}
      {isCandleBlown && (
        <points ref={smokeRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[smokePositions, 3]}
            />
          </bufferGeometry>
          <pointsMaterial size={0.08} color="#94a3b8" transparent opacity={0.6} />
        </points>
      )}
    </group>
  );
};
