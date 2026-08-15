import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, Sparkles, ContactShadows } from '@react-three/drei';
import confetti from 'canvas-confetti';
import * as THREE from 'three';
import { Flame, Mic, MicOff, Sparkles as SparklesIcon, Sun, Moon } from 'lucide-react';

interface CandleFlameProps {
  position: [number, number, number];
  lit: boolean;
  onClick: (e: { stopPropagation: () => void }) => void;
}

function CandleFlame({ position, lit, onClick }: CandleFlameProps) {
  const flameRef = useRef<THREE.Mesh>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    if (lit && flameRef.current) {
      const time = state.clock.getElapsedTime();
      flameRef.current.scale.x = 1 + Math.sin(time * 15) * 0.12;
      flameRef.current.scale.y = 1 + Math.cos(time * 20) * 0.18;
      if (lightRef.current) {
        lightRef.current.intensity = 2 + Math.sin(time * 25) * 0.6;
      }
    }
  });

  return (
    <group position={position} onClick={onClick}>
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 0.5, 16]} />
        <meshStandardMaterial color="#FF2E93" roughness={0.2} metalness={0.1} />
      </mesh>
      {lit && (
        <group position={[0, 0.55, 0]}>
          <mesh ref={flameRef}>
            <sphereGeometry args={[0.065, 16, 16]} />
            <meshBasicMaterial color="#FFEAA7" />
          </mesh>
          <pointLight ref={lightRef} color="#FFEAA7" intensity={2} distance={1.8} />
        </group>
      )}
    </group>
  );
}

interface CakeProps {
  litCandles: boolean[];
  toggleCandle: (index: number) => void;
  isSunsetTheme?: boolean;
}

function Cake({ litCandles, toggleCandle, isSunsetTheme }: CakeProps) {
  return (
    <group position={[0, -1.25, 0]} scale={0.78}>
      {/* Outer Glow Ring */}
      <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2, 2.4, 64]} />
        <meshBasicMaterial color={isSunsetTheme ? "#ff9a9e" : "#7B2CBF"} transparent opacity={0.3} />
      </mesh>

      {/* Cake Plate */}
      <mesh position={[0, 0, 0]} receiveShadow>
        <cylinderGeometry args={[2, 1.8, 0.14, 64]} />
        <meshStandardMaterial color={isSunsetTheme ? "#fff5f5" : "#F8F9FA"} roughness={0.1} metalness={0.3} />
      </mesh>

      {/* Bottom Tier */}
      <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.5, 1.5, 0.7, 64]} />
        <meshStandardMaterial color={isSunsetTheme ? "#ff85a2" : "#7B2CBF"} roughness={0.3} />
      </mesh>

      {/* Frosting Trim Bottom */}
      <mesh position={[0, 0.81, 0]}>
        <torusGeometry args={[1.51, 0.05, 16, 64]} />
        <meshStandardMaterial color={isSunsetTheme ? "#fbb1bd" : "#FF2E93"} roughness={0.2} />
      </mesh>

      {/* Top Tier */}
      <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1, 1, 0.5, 64]} />
        <meshStandardMaterial color={isSunsetTheme ? "#f72585" : "#FF2E93"} roughness={0.3} />
      </mesh>

      {/* Frosting Trim Top */}
      <mesh position={[0, 1.31, 0]}>
        <torusGeometry args={[1.01, 0.045, 16, 64]} />
        <meshStandardMaterial color="#FFEAA7" roughness={0.2} />
      </mesh>

      {/* Candles */}
      {litCandles.map((isLit, idx) => {
        const angle = (idx / litCandles.length) * Math.PI * 2;
        const radius = 0.6;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        return (
          <CandleFlame
            key={idx}
            position={[x, 1.3, z]}
            lit={isLit}
            onClick={(e) => {
              e.stopPropagation();
              toggleCandle(idx);
            }}
          />
        );
      })}
    </group>
  );
}

interface CakeSceneProps {
  recipientName: string;
  senderName: string;
  onNextPage: () => void;
}

export default function CakeScene({ recipientName, senderName, onNextPage }: CakeSceneProps) {
  const [candles, setCandles] = useState([true, true, true, true, true]);
  const [micActive, setMicActive] = useState(false);
  const [isSunsetTheme, setIsSunsetTheme] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const micStreamRef = useRef<MediaStream | null>(null);

  const toggleCandle = (index: number) => {
    const updated = [...candles];
    updated[index] = false;
    setCandles(updated);

    if (updated.every((c) => !c)) {
      triggerFireworks();
    }
  };

  const blowAllCandles = () => {
    setCandles([false, false, false, false, false]);
    triggerFireworks();
  };

  const toggleMic = async () => {
    if (micActive) {
      if (micStreamRef.current) {
        micStreamRef.current.getTracks().forEach((track) => track.stop());
      }
      setMicActive(false);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      micStreamRef.current = stream;

      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const audioCtx = new AudioCtx();
      audioContextRef.current = audioCtx;

      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      analyserRef.current = analyser;

      const source = audioCtx.createMediaStreamSource(stream);
      source.connect(analyser);

      setMicActive(true);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      const checkBlow = () => {
        if (!analyserRef.current) return;
        analyserRef.current.getByteFrequencyData(dataArray);

        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) {
          sum += dataArray[i];
        }
        const averageVolume = sum / dataArray.length;

        if (averageVolume > 70) {
          blowAllCandles();
        } else {
          requestAnimationFrame(checkBlow);
        }
      };

      checkBlow();
    } catch (err) {
      console.warn("Microphone access denied or unsupported", err);
      setMicActive(false);
    }
  };

  useEffect(() => {
    return () => {
      if (micStreamRef.current) {
        micStreamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const triggerFireworks = () => {
    const duration = 4 * 1000;
    const animationEnd = Date.now() + duration;

    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) return clearInterval(interval);

      confetti({
        particleCount: 60,
        startVelocity: 35,
        spread: 360,
        origin: { x: Math.random(), y: Math.random() - 0.2 },
        colors: ['#FF2E93', '#7B2CBF', '#FFEAA7', '#F8F9FA']
      });
    }, 250);
  };

  const allBlownOut = candles.every((c) => !c);

  return (
    <div className={`w-full h-full min-h-[100dvh] relative overflow-hidden transition-colors duration-1000 ${
      isSunsetTheme
        ? 'bg-gradient-to-b from-[#2d142c] via-[#5c2243] to-[#ff9a9e]'
        : 'bg-radial from-[#1A102F] via-[#0B0D13] to-[#040508]'
    }`}>
      
      {/* UI Header Card - Placed safely in the upper dark space with crisp spacing */}
      <div className="absolute top-20 sm:top-24 left-0 right-0 z-20 text-center pointer-events-none px-4 flex justify-center">
        <div className="max-w-lg w-full bg-black/40 border border-white/10 backdrop-blur-md px-6 py-3 rounded-2xl shadow-2xl space-y-1">
          <h1 className="text-2xl sm:text-3xl font-extrabold font-display pink-purple-text drop-shadow-[0_0_20px_rgba(255,46,147,0.5)]">
            {allBlownOut ? `🎉 Happy Birthday ${recipientName}! 🎉` : `Make a Wish, ${recipientName}!`}
          </h1>
          <p className="text-xs sm:text-sm text-[#FFEAA7]">
            Crafted with ❤️ by <strong className="text-[#FF2E93]">{senderName}</strong> for <strong className="text-[#FFEAA7]">{recipientName}</strong>
          </p>
          <p className="text-[11px] text-[#A0A5B5]">
            {allBlownOut ? "You blew out all the candles! Step into the galaxy timeline below." : "Blow into your mic 🎙️ or tap flames to blow them out."}
          </p>
        </div>
      </div>

      {/* Theme & Mic Blow Controls */}
      <div className="absolute top-24 right-4 z-30 flex items-center gap-2 pointer-events-auto">
        <button
          onClick={() => setIsSunsetTheme(!isSunsetTheme)}
          className="p-2.5 rounded-full glass-panel text-[#FFEAA7] border border-[#FFEAA7]/30 hover:scale-105 transition-transform"
          title="Toggle Sunset / Cosmic Theme"
        >
          {isSunsetTheme ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-purple-300" />}
        </button>

        <button
          onClick={toggleMic}
          className={`px-3 py-2 rounded-full glass-panel border text-xs font-bold flex items-center gap-1.5 transition-all ${
            micActive
              ? 'bg-[#FF2E93]/20 border-[#FF2E93] text-[#FF2E93] animate-pulse'
              : 'border-white/20 text-white'
          }`}
        >
          {micActive ? <Mic className="w-4 h-4 text-[#FF2E93]" /> : <MicOff className="w-4 h-4 text-slate-400" />}
          <span>{micActive ? 'Blow Mic!' : 'Mic Blow 🎙️'}</span>
        </button>
      </div>

      {/* 3D WebGL Canvas - Positioned camera back so cake sits in lower 60% of viewport */}
      <Canvas camera={{ position: [0, 2.8, 6.2], fov: 45 }}>
        <ambientLight intensity={isSunsetTheme ? 1.2 : 0.8} />
        <directionalLight position={[5, 8, 5]} intensity={isSunsetTheme ? 1.8 : 1.3} color={isSunsetTheme ? "#ffb8b8" : "#ffffff"} castShadow />
        <pointLight position={[-5, 5, -5]} intensity={0.6} color={isSunsetTheme ? "#ff9a9e" : "#7B2CBF"} />

        <Float speed={1.2} rotationIntensity={0.15} floatIntensity={0.2}>
          <Cake litCandles={candles} toggleCandle={toggleCandle} isSunsetTheme={isSunsetTheme} />
        </Float>

        <Sparkles count={80} scale={6} size={3} speed={0.4} color="#FFEAA7" />
        <ContactShadows position={[0, -1.8, 0]} opacity={0.6} scale={8} blur={2} far={4} />
        <OrbitControls enableZoom={false} maxPolarAngle={Math.PI / 2} minPolarAngle={Math.PI / 4} />
      </Canvas>

      {/* Instructional Pill */}
      {!allBlownOut && (
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-20 pointer-events-auto">
          <button
            onClick={blowAllCandles}
            className="px-5 py-2.5 rounded-full glass-panel border border-[#FF2E93]/40 text-[#FFEAA7] text-xs font-semibold shadow-2xl flex items-center gap-2 animate-bounce"
          >
            <Flame className="w-4 h-4 text-[#FF2E93] fill-[#FF2E93]" />
            <span>Tap to Blow All Candles 🎂</span>
            <SparklesIcon className="w-3.5 h-3.5 text-[#FFEAA7]" />
          </button>
        </div>
      )}

      {/* Navigation Button */}
      {allBlownOut && (
        <div className="absolute bottom-20 left-0 right-0 z-20 text-center pointer-events-auto px-4">
          <button
            onClick={onNextPage}
            className="px-8 py-3.5 rounded-full pink-purple-gradient text-white text-base font-bold shadow-[0_0_30px_rgba(255,46,147,0.6)] hover:scale-105 active:scale-95 transition-transform"
          >
            Unwrap Wax-Sealed Envelope 💌 ➔
          </button>
        </div>
      )}
    </div>
  );
}
