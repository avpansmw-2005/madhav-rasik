import React, { useRef, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Check if WebGL is supported
function isWebGLAvailable() {
  try {
    const canvas = document.createElement('canvas');
    return !!(window.WebGLRenderingContext && (canvas.getContext('webgl') || canvas.getContext('experimental-webgl')));
  } catch (e) {
    return false;
  }
}

// 3D Flute (Bansuri) Component
const Flute: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const { size } = useThree();
  const mouse = useRef({ x: 0, y: 0 });

  // Handle mouse move to capture coordinates
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse positions to [-1, 1]
      mouse.current.x = (e.clientX / size.width) * 2 - 1;
      mouse.current.y = -(e.clientY / size.height) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [size]);

  useFrame((state) => {
    if (!groupRef.current) return;

    const t = state.clock.getElapsedTime();

    // Lerp rotation based on mouse coordinates for dynamic tilt
    const targetRotZ = mouse.current.x * 0.25;
    const targetRotX = mouse.current.y * 0.2 + 0.2; // default tilt
    const targetRotY = mouse.current.x * 0.15;

    groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, targetRotZ, 0.05);
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.05);
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.05);

    // Smooth hover float
    const floatOffset = Math.sin(t * 1.5) * 0.15;
    const targetY = mouse.current.y * 0.3 + floatOffset;
    const targetX = mouse.current.x * 0.3;

    groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.05);
    groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.05);
  });

  return (
    <group ref={groupRef} scale={[1.2, 1.2, 1.2]}>
      {/* Main Flute Body: Cylinder */}
      <mesh rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.07, 0.07, 3.8, 32]} />
        <meshStandardMaterial 
          color="#F3CA6B" 
          metalness={0.9} 
          roughness={0.15} 
          envMapIntensity={1.5}
        />
      </mesh>

      {/* Decorative Traditional Red Threads (Saffron/Orange wrapping at ends and center) */}
      <mesh position={[-1.7, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.075, 0.075, 0.15, 32]} />
        <meshStandardMaterial color="#E66A00" roughness={0.7} />
      </mesh>
      <mesh position={[-1.4, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.072, 0.072, 0.04, 32]} />
        <meshStandardMaterial color="#026848" roughness={0.7} />
      </mesh>
      <mesh position={[1.7, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.075, 0.075, 0.15, 32]} />
        <meshStandardMaterial color="#E66A00" roughness={0.7} />
      </mesh>
      <mesh position={[1.4, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.072, 0.072, 0.04, 32]} />
        <meshStandardMaterial color="#026848" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.073, 0.073, 0.08, 32]} />
        <meshStandardMaterial color="#E66A00" roughness={0.7} />
      </mesh>

      {/* Seven Finger Holes */}
      {[-0.9, -0.6, -0.3, 0.2, 0.5, 0.8, 1.1].map((pos, idx) => (
        <mesh key={idx} position={[pos, 0.068, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.006, 16]} />
          <meshBasicMaterial color="#1a1200" />
        </mesh>
      ))}

      {/* Shimmer Highlight */}
      <pointLight position={[0, 2, 1]} intensity={3} color="#FDFBF7" distance={5} />
    </group>
  );
};

// Interactive Gold Dust Particles
const GoldDust: React.FC = () => {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 180;
  const positions = useRef(new Float32Array(count * 3));
  const mouse = useRef({ x: 0, y: 0 });

  // Generate random positions
  useEffect(() => {
    for (let i = 0; i < count; i++) {
      positions.current[i * 3] = (Math.random() - 0.5) * 8; // X
      positions.current[i * 3 + 1] = (Math.random() - 0.5) * 5; // Y
      positions.current[i * 3 + 2] = (Math.random() - 0.5) * 3; // Z
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) - 0.5;
      mouse.current.y = -(e.clientY / window.innerHeight) + 0.5;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    const t = state.clock.getElapsedTime();

    // Rotate points slowly
    pointsRef.current.rotation.y = t * 0.03;
    pointsRef.current.rotation.x = t * 0.01;

    // React to mouse movement
    pointsRef.current.position.x = THREE.MathUtils.lerp(pointsRef.current.position.x, mouse.current.x * 0.8, 0.03);
    pointsRef.current.position.y = THREE.MathUtils.lerp(pointsRef.current.position.y, mouse.current.y * 0.8, 0.03);
  });

  return (
    <Points ref={pointsRef} positions={positions.current} stride={3}>
      <PointMaterial
        transparent
        color="#F3CA6B"
        size={0.07}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        opacity={0.8}
      />
    </Points>
  );
};

// FPS Monitor inside Canvas to check performance
interface FpsCheckerProps {
  onLowPerformance: () => void;
}

const FpsChecker: React.FC<FpsCheckerProps> = ({ onLowPerformance }) => {
  const lastTime = useRef(performance.now());
  const frames = useRef(0);
  const lowFpsCount = useRef(0);

  useFrame(() => {
    frames.current++;
    const now = performance.now();
    if (now >= lastTime.current + 1000) {
      const fps = Math.round((frames.current * 1000) / (now - lastTime.current));
      if (fps < 30) {
        lowFpsCount.current++;
        if (lowFpsCount.current >= 3) {
          // 3 consecutive seconds below 30 FPS
          onLowPerformance();
        }
      } else {
        lowFpsCount.current = 0;
      }
      frames.current = 0;
      lastTime.current = now;
    }
  });

  return null;
};

// Main ThreeCanvas Component with Fallback Logic
export const ThreeCanvas: React.FC = () => {
  const [useFallback, setUseFallback] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // If WebGL is not supported, go straight to fallback
  useEffect(() => {
    if (!isWebGLAvailable()) {
      setUseFallback(true);
      setIsLoading(false);
      return;
    }

    // Set 1.5s load timeout. If webgl is not loaded, switch to fallback
    const timer = setTimeout(() => {
      if (isLoading) {
        setUseFallback(true);
        setIsLoading(false);
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, [isLoading]);

  // Handle fallback trigger
  const handleFallback = () => {
    setUseFallback(true);
    setIsLoading(false);
  };

  const handleCreated = () => {
    setIsLoading(false);
  };

  if (useFallback) {
    return (
      <div className="absolute inset-0 w-full h-full -z-10 bg-peacock-dark overflow-hidden flex items-center justify-center">
        {/* CSS Aura Background */}
        <div className="absolute w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,_rgba(243,202,107,0.08)_0%,_rgba(5,10,18,0)_70%)] animate-pulse" />
        <div className="absolute w-[800px] h-[300px] bg-gradient-to-r from-transparent via-gold-liquid/5 to-transparent rotate-12 blur-3xl transform animate-float-slow" />
        
        {/* Floating CSS Gold Particles */}
        <div className="absolute inset-0">
          {[...Array(30)].map((_, i) => {
            const size = Math.random() * 4 + 2;
            const left = Math.random() * 100;
            const top = Math.random() * 100;
            const delay = Math.random() * 10;
            const duration = Math.random() * 15 + 10;

            return (
              <div
                key={i}
                className="absolute rounded-full bg-gold-liquid opacity-60"
                style={{
                  width: `${size}px`,
                  height: `${size}px`,
                  left: `${left}%`,
                  top: `${top}%`,
                  animation: `floatCSS ${duration}s ease-in-out infinite`,
                  animationDelay: `${delay}s`,
                  boxShadow: '0 0 8px #F3CA6B',
                }}
              />
            );
          })}
        </div>

        {/* CSS Flute Silhouette/Graphic */}
        <div className="relative w-80 h-4 bg-gradient-to-r from-gold-liquid/40 via-gold-liquid to-gold-liquid/40 rounded-full shadow-[0_0_30px_rgba(243,202,107,0.3)] transform rotate-[-6deg] flex justify-around items-center px-4 animate-float-slow">
          <div className="w-1.5 h-1.5 bg-peacock-dark rounded-full"></div>
          <div className="w-1.5 h-1.5 bg-peacock-dark rounded-full"></div>
          <div className="w-1.5 h-1.5 bg-peacock-dark rounded-full"></div>
          <div className="w-1.5 h-1.5 bg-peacock-dark rounded-full"></div>
          <div className="w-1.5 h-1.5 bg-peacock-dark rounded-full"></div>
          <div className="w-1.5 h-1.5 bg-peacock-dark rounded-full"></div>
          <div className="w-1.5 h-1.5 bg-peacock-dark rounded-full"></div>
          
          {/* Saffron threads in CSS */}
          <div className="absolute left-4 w-2 h-5 bg-saffron rounded-sm"></div>
          <div className="absolute right-4 w-2 h-5 bg-saffron rounded-sm"></div>
        </div>

        <style>{`
          @keyframes floatCSS {
            0%, 100% {
              transform: translateY(0px) translateX(0px);
              opacity: 0.2;
            }
            50% {
              transform: translateY(-40px) translateX(20px);
              opacity: 0.8;
            }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="absolute inset-0 w-full h-full -z-10 bg-peacock-dark overflow-hidden">
      {/* Deep Sacred Mandala BG rotating */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04] flex items-center justify-center">
        {/* Layer 1 rotating CW */}
        <svg 
          className="w-[800px] h-[800px] text-gold-liquid animate-spin-slow-cw" 
          viewBox="0 0 100 100"
          fill="none" 
          stroke="currentColor" 
          strokeWidth="0.1"
        >
          <circle cx="50" cy="50" r="45" />
          <circle cx="50" cy="50" r="30" />
          {[...Array(24)].map((_, i) => {
            const angle = (i * 360) / 24;
            return (
              <line 
                key={i} 
                x1="50" 
                y1="50" 
                x2={50 + 45 * Math.cos((angle * Math.PI) / 180)} 
                y2={50 + 45 * Math.sin((angle * Math.PI) / 180)} 
              />
            );
          })}
          {[...Array(12)].map((_, i) => {
            const angle = (i * 360) / 12;
            return (
              <circle
                key={i}
                cx={50 + 30 * Math.cos((angle * Math.PI) / 180)}
                cy={50 + 30 * Math.sin((angle * Math.PI) / 180)}
                r="6"
              />
            );
          })}
        </svg>

        {/* Layer 2 rotating CCW */}
        <svg 
          className="absolute w-[950px] h-[950px] text-gold-liquid opacity-60 animate-spin-slow-ccw" 
          viewBox="0 0 100 100"
          fill="none" 
          stroke="currentColor" 
          strokeWidth="0.08"
        >
          <circle cx="50" cy="50" r="48" strokeDasharray="2,2" />
          {[...Array(36)].map((_, i) => {
            const angle = (i * 360) / 36;
            return (
              <path
                key={i}
                d={`M 50 50 Q ${50 + 20 * Math.cos(((angle + 10) * Math.PI) / 180)} ${50 + 20 * Math.sin(((angle + 10) * Math.PI) / 180)} ${50 + 48 * Math.cos((angle * Math.PI) / 180)} ${50 + 48 * Math.sin((angle * Math.PI) / 180)}`}
              />
            );
          })}
        </svg>
      </div>

      {/* 3D Canvas */}
      <Suspense fallback={null}>
        <Canvas
          camera={{ position: [0, 0, 4.5], fov: 60 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          onCreated={handleCreated}
        >
          <ambientLight intensity={0.4} color="#C5B288" />
          <directionalLight position={[2, 5, 2]} intensity={1.8} color="#FDFBF7" />
          <directionalLight position={[-2, -5, -2]} intensity={0.5} color="#0B1426" />
          
          <Flute />
          <GoldDust />
          <FpsChecker onLowPerformance={handleFallback} />
        </Canvas>
      </Suspense>

      {/* Loading state visual indicator */}
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-peacock-dark/80">
          <div className="w-12 h-12 border-4 border-gold-liquid border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}
    </div>
  );
};
