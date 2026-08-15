import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Sparkles, ContactShadows } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import * as THREE from 'three';
import { Heart, Sparkles as SparklesIcon } from 'lucide-react';

interface GiftBoxProps {
  isOpen: boolean;
  onClick: () => void;
}

// 3D Gift Box Component with Animated Lid
function GiftBox({ isOpen, onClick }: GiftBoxProps) {
  const lidRef = useRef<THREE.Group>(null);
  const giftGroupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (lidRef.current) {
      if (isOpen) {
        lidRef.current.position.y = THREE.MathUtils.lerp(lidRef.current.position.y, 1.8, delta * 4);
        lidRef.current.rotation.x = THREE.MathUtils.lerp(lidRef.current.rotation.x, -0.6, delta * 4);
        lidRef.current.rotation.z = THREE.MathUtils.lerp(lidRef.current.rotation.z, 0.4, delta * 4);
      } else {
        lidRef.current.position.y = THREE.MathUtils.lerp(lidRef.current.position.y, 0.55, delta * 4);
        lidRef.current.rotation.x = THREE.MathUtils.lerp(lidRef.current.rotation.x, 0, delta * 4);
        lidRef.current.rotation.z = THREE.MathUtils.lerp(lidRef.current.rotation.z, 0, delta * 4);
      }
    }
  });

  return (
    <group ref={giftGroupRef} onClick={onClick} position={[0, -0.5, 0]}>
      {/* Box Base */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.6, 1, 1.6]} />
        <meshStandardMaterial color="#7B2CBF" roughness={0.3} metalness={0.2} />
      </mesh>

      {/* Base Ribbon Cross - X */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.62, 1.02, 0.22]} />
        <meshStandardMaterial color="#FF2E93" roughness={0.2} metalness={0.3} />
      </mesh>
      {/* Base Ribbon Cross - Z */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.22, 1.02, 1.62]} />
        <meshStandardMaterial color="#FF2E93" roughness={0.2} metalness={0.3} />
      </mesh>

      {/* Animated Box Lid */}
      <group ref={lidRef} position={[0, 0.55, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.7, 0.25, 1.7]} />
          <meshStandardMaterial color="#9D4EDD" roughness={0.3} metalness={0.1} />
        </mesh>
        {/* Lid Ribbon Cross */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.72, 0.27, 0.24]} />
          <meshStandardMaterial color="#FF2E93" roughness={0.2} metalness={0.3} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.24, 0.27, 1.72]} />
          <meshStandardMaterial color="#FF2E93" roughness={0.2} metalness={0.3} />
        </mesh>

        {/* 3D Bow on Lid */}
        <mesh position={[0, 0.2, 0]} rotation={[0, 0, 0.4]}>
          <torusGeometry args={[0.18, 0.06, 16, 32]} />
          <meshStandardMaterial color="#FF2E93" />
        </mesh>
        <mesh position={[0, 0.2, 0]} rotation={[0, 0, -0.4]}>
          <torusGeometry args={[0.18, 0.06, 16, 32]} />
          <meshStandardMaterial color="#FF2E93" />
        </mesh>
      </group>
    </group>
  );
}

interface GiftSceneProps {
  onNextPage?: () => void;
  friendName?: string;
  customLetter?: string;
}

export default function GiftScene({ onNextPage, friendName = "Bestie", customLetter }: GiftSceneProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [loved, setLoved] = useState(false);

  const handleOpenGift = () => {
    if (!isOpen) {
      setIsOpen(true);
      confetti({
        particleCount: 80,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#FF2E93', '#7B2CBF', '#FFEAA7']
      });
    }
  };

  const defaultLetter = "Happy Birthday to the most amazing person! 🥳 Thank you for all the unforgettable memories, late-night laughs, and always having my back. May this year bring you endless happiness and success!";

  return (
    <div className="w-full h-full min-h-[100dvh] relative overflow-hidden bg-radial from-[#1A102F] via-[#0B0D13] to-[#040508]">
      
      {/* Page Header */}
      <div className="absolute top-10 left-0 right-0 z-10 text-center pointer-events-none px-4 space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold font-display pink-purple-text drop-shadow-[0_0_25px_rgba(255,46,147,0.5)]">
          {isOpen ? "A Special Letter For You 💌" : "You've Got a Gift! 🎁"}
        </h1>
        <p className="text-sm sm:text-base text-[#A0A5B5]">
          {isOpen ? "Read your personalized birthday letter below." : "Tap the gift box to unwrap it!"}
        </p>
      </div>

      {/* 3D Canvas */}
      <Canvas camera={{ position: [0, 1.8, 4.5], fov: 48 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[4, 6, 4]} intensity={1.5} castShadow />
        <pointLight position={[-3, -2, -2]} intensity={0.4} color="#FF2E93" />

        <Float speed={isOpen ? 0.5 : 1.8} rotationIntensity={0.2} floatIntensity={0.4}>
          <GiftBox isOpen={isOpen} onClick={handleOpenGift} />
        </Float>

        {isOpen && <Sparkles count={100} scale={5} size={4} speed={0.8} color="#FF2E93" />}
        <ContactShadows position={[0, -1.1, 0]} opacity={0.6} scale={6} blur={2.5} far={4} />

        <OrbitControls enableZoom={false} maxPolarAngle={Math.PI / 2} minPolarAngle={Math.PI / 4} />
      </Canvas>

      {/* Floating Handwritten Birthday Card Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 80, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="absolute bottom-16 left-1/2 -translate-x-1/2 z-20 w-[90%] max-w-[500px] glass-card-glow p-6 sm:p-8 rounded-3xl text-center space-y-4"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-[#FFEAA7] flex items-center gap-1.5">
                <SparklesIcon className="w-4 h-4 text-[#FF2E93]" /> Birthday Letter
              </span>
              <button
                onClick={() => setLoved(!loved)}
                className={`p-2 rounded-full border transition-all ${
                  loved
                    ? 'bg-[#FF2E93]/20 border-[#FF2E93] text-[#FF2E93]'
                    : 'bg-white/5 border-white/10 text-[#A0A5B5]'
                }`}
              >
                <Heart className={`w-4 h-4 ${loved ? 'fill-[#FF2E93]' : ''}`} />
              </button>
            </div>

            {/* Handwritten Message */}
            <div className="text-left space-y-3">
              <h2 className="text-2xl sm:text-3xl font-bold font-handwriting text-[#FFEAA7]">
                Dear {friendName},
              </h2>
              <p className="text-lg sm:text-xl font-handwriting leading-relaxed text-[#F8F9FA]/90 white-space-pre-line">
                {customLetter || defaultLetter}
              </p>
              <p className="text-right font-handwriting text-xl text-[#FF2E93] font-bold pt-2">
                With endless love & wishes ✨
              </p>
            </div>

            {/* Next Page Navigation Button */}
            {onNextPage && (
              <button
                onClick={onNextPage}
                className="w-full py-3 rounded-full pink-purple-gradient text-white text-sm font-bold shadow-[0_0_25px_rgba(255,46,147,0.5)] hover:scale-105 active:scale-95 transition-transform"
              >
                Next Experience 🎮 ➔
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
