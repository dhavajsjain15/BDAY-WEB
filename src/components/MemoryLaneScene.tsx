import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Image as DreiImage, Text } from '@react-three/drei';
import { motion } from 'framer-motion';
import * as THREE from 'three';

export interface MemoryItem {
  id: number;
  url: string;
  caption: string;
  date: string;
}

interface MemoryCard3DProps extends MemoryItem {
  position: [number, number, number];
  rotation: [number, number, number];
  isFlipped: boolean;
  onClick: () => void;
}

function MemoryCard3D({ url, caption, date, position, rotation, isFlipped, onClick }: MemoryCard3DProps) {
  const meshRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((_, delta) => {
    if (meshRef.current) {
      const targetScale = hovered ? 1.12 : 1;
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), delta * 6);

      const targetRotationY = isFlipped ? Math.PI : rotation[1];
      meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, targetRotationY, delta * 8);
    }
  });

  return (
    <Float speed={1.3} rotationIntensity={0.2} floatIntensity={0.3}>
      <group
        ref={meshRef}
        position={position}
        rotation={rotation}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        onClick={onClick}
      >
        {/* Front Side Polaroid Frame */}
        <mesh position={[0, 0, -0.01]} castShadow>
          <planeGeometry args={[1.5, 1.9]} />
          <meshStandardMaterial color="#ffffff" roughness={0.2} />
        </mesh>
        <DreiImage url={url} scale={[1.3, 1.1]} position={[0, 0.22, 0.01]} radius={0.02} />
        <Text position={[0, -0.52, 0.02]} fontSize={0.09} color="#2d3436" maxWidth={1.3} textAlign="center">
          {caption}
        </Text>
        {date && (
          <Text position={[0, -0.72, 0.02]} fontSize={0.07} color="#a4b0be">
            📅 {date}
          </Text>
        )}

        {/* Back Side Frame (Rotated 180°) */}
        <group rotation={[0, Math.PI, 0]}>
          <mesh position={[0, 0, 0.01]} castShadow>
            <planeGeometry args={[1.5, 1.9]} />
            <meshStandardMaterial color="#FAF0E6" roughness={0.4} />
          </mesh>
          <Text
            position={[0, 0.25, 0.03]}
            fontSize={0.12}
            color="#FF2E93"
            anchorX="center"
            anchorY="middle"
            font="https://fonts.gstatic.com/s/caveat/v18/WnBcHaoC5P4Pt30O59G121aI.woff"
          >
            {date || "Special Memory"}
          </Text>
          <Text position={[0, -0.2, 0.03]} fontSize={0.08} color="#636e72" maxWidth={1.3} textAlign="center">
            "{caption || "A moment to hold onto forever. Tap to flip back! ✨"}"
          </Text>
        </group>
      </group>
    </Float>
  );
}

interface MemoryLaneSceneProps {
  memories: MemoryItem[];
  senderName: string;
  onNextPage: () => void;
}

export default function MemoryLaneScene({ memories, senderName, onNextPage }: MemoryLaneSceneProps) {
  const [activeMemory, setActiveMemory] = useState<MemoryItem | null>(null);
  const [flippedCardId, setFlippedCardId] = useState<number | null>(null);

  const handleCardClick = (item: MemoryItem) => {
    if (flippedCardId === item.id) {
      setFlippedCardId(null);
      setActiveMemory(item);
    } else {
      setFlippedCardId(item.id);
      if (navigator.vibrate) navigator.vibrate(10);
    }
  };

  return (
    <div className="w-full h-full min-h-[100dvh] relative overflow-hidden bg-radial from-[#1e3799] via-[#0c2461] to-[#04091a]">
      
      {/* Header */}
      <div className="absolute top-12 left-0 right-0 z-10 text-center pointer-events-none px-4 space-y-1">
        <h1 className="text-3xl sm:text-4xl font-extrabold font-display pink-purple-text drop-shadow-[0_0_25px_rgba(255,46,147,0.5)]">
          📸 Timeline of Memories
        </h1>
        <p className="text-xs sm:text-sm text-[#82ccdd]">
          Curated with ❤️ by <strong className="text-[#FFEAA7]">{senderName}</strong>
        </p>
        <p className="text-xs text-[#A0A5B5]">
          Tap any polaroid to flip 180° & reveal handwritten notes!
        </p>
      </div>

      {/* 3D WebGL Canvas */}
      <Canvas camera={{ position: [0, 0, 4.5], fov: 50 }}>
        <ambientLight intensity={1.2} />
        <directionalLight position={[4, 5, 3]} intensity={1} />
        
        {memories.map((item, idx) => {
          const count = memories.length;
          const x = (idx - (count - 1) / 2) * 1.8;
          const y = idx % 2 === 0 ? 0.25 : -0.25;
          const z = idx % 2 === 0 ? 0 : -0.3;
          return (
            <MemoryCard3D
              key={item.id || idx}
              {...item}
              position={[x, y, z]}
              rotation={[0, (idx - 1) * -0.1, 0]}
              isFlipped={flippedCardId === item.id}
              onClick={() => handleCardClick(item)}
            />
          );
        })}

        <OrbitControls enableZoom={true} maxPolarAngle={Math.PI / 1.8} minPolarAngle={Math.PI / 2.2} />
      </Canvas>

      {/* Lightbox inspection */}
      {activeMemory && (
        <div
          onClick={() => setActiveMemory(null)}
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer"
        >
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white p-5 rounded-2xl text-center max-w-xs space-y-3 shadow-2xl"
          >
            <img src={activeMemory.url} alt="detail" className="w-full rounded-xl object-cover max-h-64" />
            <h4 className="text-base font-bold text-slate-800">{activeMemory.caption}</h4>
            <span className="text-xs text-slate-500 font-semibold">{activeMemory.date}</span>
          </motion.div>
        </div>
      )}

      {/* Navigation Button */}
      <div className="absolute bottom-24 left-0 right-0 z-20 text-center pointer-events-auto px-4">
        <button
          onClick={onNextPage}
          className="px-8 py-3.5 rounded-full pink-purple-gradient text-white text-base font-bold shadow-[0_0_30px_rgba(255,46,147,0.6)] hover:scale-105 active:scale-95 transition-transform"
        >
          Unwrap Present Boxes 🎁 ➔
        </button>
      </div>
    </div>
  );
}
