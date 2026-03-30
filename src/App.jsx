import React, { useRef, useEffect, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Html, ContactShadows, useGLTF } from "@react-three/drei";
import * as THREE from "three";

// Shared animation target state
const targetState = {
  rotY: 0,
  rotX: 0,
  scale: 1,
  posZ: 0,
  floatIntensity: 0,
};

// Current state for smooth interpolation
const currentState = {
  rotY: 0,
  rotX: 0,
  scale: 1,
  posZ: 0,
  floatIntensity: 0,
};

// Helper for linear interpolation
const lerp = (start, end, t) => start + (end - start) * t;

function HeadphoneModel() {
  const ref = useRef();

  // REPLACE THIS PATH WITH your actual GLB file name in the public folder!
  const { scene } = useGLTF("/headphones.glb");

  useFrame((state) => {
    if (!ref.current) return;

    // Smoothly interpolate current state towards target state
    currentState.rotY = THREE.MathUtils.lerp(
      currentState.rotY,
      targetState.rotY,
      0.08,
    );
    currentState.rotX = THREE.MathUtils.lerp(
      currentState.rotX,
      targetState.rotX,
      0.08,
    );
    currentState.scale = THREE.MathUtils.lerp(
      currentState.scale,
      targetState.scale,
      0.08,
    );
    currentState.posZ = THREE.MathUtils.lerp(
      currentState.posZ,
      targetState.posZ,
      0.08,
    );
    currentState.floatIntensity = THREE.MathUtils.lerp(
      currentState.floatIntensity,
      targetState.floatIntensity,
      0.08,
    );

    // Apply smoothed values
    ref.current.rotation.y = currentState.rotY;
    ref.current.rotation.x = currentState.rotX;
    ref.current.scale.setScalar(currentState.scale);
    ref.current.position.z = currentState.posZ;

    // Apply animated float effect
    ref.current.position.y =
      Math.sin(state.clock.elapsedTime * 2) *
      0.12 *
      currentState.floatIntensity;
  });

  return (
    <group>
      <group ref={ref} position={[0, 0, 0]}>
        <primitive object={scene} scale={5} />
      </group>

      {/* Subtle dynamic shadow */}
      <ContactShadows
        position={[0, -1.5, 0]}
        opacity={0.8}
        scale={15}
        blur={3}
        far={5}
        color="#000000"
      />
    </group>
  );
}

// Preload the model for better performance
useGLTF.preload("/headphones.glb");

function Loader() {
  return (
    <Html center>
      <div className="flex flex-col items-center justify-center opacity-70">
        <div className="relative w-12 h-12 flex items-center justify-center mb-6">
          <div className="absolute inset-0 border-2 border-red-900 rounded-full"></div>
          <div className="absolute inset-0 border-2 border-t-red-500 rounded-full animate-spin"></div>
          <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_10px_#ef4444]"></div>
        </div>
        <p className="text-white text-[10px] tracking-[0.4em] uppercase font-bold">
          Loading Decks
        </p>
      </div>
    </Html>
  );
}

// Sleek Premium Navbar updated for Sound Room
function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 py-5 md:px-12 bg-gradient-to-b from-black/80 to-transparent backdrop-blur-[2px]">
      <div className="flex items-center gap-2 cursor-pointer">
        <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-red-600 to-red-900 flex items-center justify-center shadow-[0_0_15px_rgba(220,38,38,0.5)]">
          <div className="w-2 h-2 bg-black rounded-full" />
        </div>
        <span className="text-white font-black tracking-widest text-lg uppercase">
          SoundRoom<span className="text-red-600">.</span>
        </span>
      </div>

      <div className="hidden md:flex gap-10 text-[11px] font-bold tracking-[0.2em] uppercase text-neutral-400">
        <a href="#courses" className="hover:text-white transition-colors">
          Courses
        </a>
        <a href="#academy" className="hover:text-white transition-colors">
          Academy
        </a>
        <a href="#contact" className="hover:text-white transition-colors">
          Contact
        </a>
      </div>

      <button className="bg-white hover:bg-neutral-200 text-black text-[10px] font-black px-6 py-2.5 rounded-full tracking-[0.2em] uppercase transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,255,255,0.4)]">
        Join Now
      </button>
    </nav>
  );
}

export default function App() {
  const containerRef = useRef(null);
  const text1Ref = useRef(null);
  const text2Ref = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const maxScroll = rect.height - window.innerHeight;
      if (maxScroll <= 0) return;

      const scrollY = -rect.top;
      const p = Math.max(0, Math.min(1, scrollY / maxScroll));

      // 3D Model Animation Phases (STRICTLY UNTOUCHED!)
      if (p < 0.25) {
        const t = p / 0.25;
        targetState.rotY = lerp(0, Math.PI / 2, t);
        targetState.scale = lerp(1, 1.15, t);
        targetState.posZ = 0;
        targetState.rotX = 0;
        targetState.floatIntensity = 0;
      } else if (p < 0.5) {
        const t = (p - 0.25) / 0.25;
        targetState.rotY = lerp(Math.PI / 2, Math.PI * 0.8, t);
        targetState.scale = 1.15;
        targetState.posZ = lerp(0, 2.5, t);
        targetState.rotX = lerp(0, -0.2, t);
        targetState.floatIntensity = 0;
      } else if (p < 0.75) {
        const t = (p - 0.5) / 0.25;
        targetState.rotY = lerp(Math.PI * 0.8, Math.PI * 1.5, t);
        targetState.scale = 1.15;
        targetState.posZ = lerp(2.5, 2.0, t);
        targetState.rotX = lerp(-0.2, -0.1, t);
        targetState.floatIntensity = lerp(0, 1, t);
      } else {
        const t = (p - 0.75) / 0.25;
        targetState.rotY = lerp(Math.PI * 1.5, Math.PI * 2, t);
        targetState.scale = lerp(1.15, 1.8, t);
        targetState.posZ = lerp(2.0, 3.5, t);
        targetState.rotX = lerp(-0.1, 0, t);
        targetState.floatIntensity = lerp(1, 0.2, t);
      }

      // Text Overlays Animation
      if (text1Ref.current) {
        const t1Opacity = p < 0.3 ? 1 - p / 0.3 : 0;
        const t1Y = p < 0.3 ? p * -150 : -150;
        const t1Blur = p < 0.3 ? p * 20 : 20;
        text1Ref.current.style.opacity = t1Opacity;
        text1Ref.current.style.transform = `translateY(${t1Y}px)`;
        text1Ref.current.style.filter = `blur(${t1Blur}px)`;
      }

      if (text2Ref.current) {
        const t2Opacity = p > 0.6 ? (p - 0.6) / 0.4 : 0;
        const t2Y = p > 0.6 ? (1 - p) * 100 : 40;
        const t2Blur = p > 0.6 ? (1 - p) * 20 : 10;
        text2Ref.current.style.opacity = Math.min(1, t2Opacity);
        text2Ref.current.style.transform = `translateY(${t2Y}px)`;
        text2Ref.current.style.filter = `blur(${t2Blur}px)`;
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-[#050505] font-sans selection:bg-red-500/30"
      style={{ height: "300vh" }}
    >
      <Navbar />

      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Deeper, more cinematic background gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(40,5,10,0.8)_0%,rgba(0,0,0,1)_70%)] z-0 pointer-events-none" />

        {/* 1. Typography Overlay */}
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none p-6">
          {/* Text 1: Initial */}
          <div
            ref={text1Ref}
            className="absolute flex flex-col items-center mt-[-10vh]"
          >
            <h1 className="text-white text-6xl md:text-8xl lg:text-[10rem] font-black tracking-tighter uppercase text-center leading-[0.85] mix-blend-screen">
              Master
              <span className="block text-transparent bg-clip-text bg-gradient-to-b from-red-500 via-red-700 to-black drop-shadow-[0_0_30px_rgba(220,38,38,0.3)]">
                The Mix
              </span>
            </h1>
            <p className="mt-8 text-neutral-400 text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase max-w-lg text-center leading-relaxed">
              Chennai's #1 DJ Academy{" "}
              <span className="text-red-600 mx-2">•</span> 2500+ Alumni{" "}
              <span className="text-red-600 mx-2">•</span> Offline & Online
            </p>
          </div>

          {/* Text 2: Final */}
          <div
            ref={text2Ref}
            className="absolute flex flex-col items-center opacity-0 translate-y-10 blur-[10px]"
          >
            <h1 className="text-white text-5xl md:text-7xl lg:text-8xl font-black tracking-tight uppercase text-center drop-shadow-2xl">
              Own The
              <span className="block text-transparent bg-clip-text bg-gradient-to-t from-red-900 via-red-600 to-white">
                Stage
              </span>
            </h1>
          </div>
        </div>

        {/* 2. 3D Canvas */}
        <div className="absolute inset-0 z-20 pointer-events-none">
          <Canvas
            camera={{ position: [0, 0, 6], fov: 45 }}
            gl={{
              antialias: true,
              alpha: true,
              toneMapping: THREE.ACESFilmicToneMapping,
            }}
            dpr={[1, 2]}
          >
            <ambientLight intensity={0.2} />
            <spotLight
              position={[10, 15, 10]}
              angle={0.3}
              penumbra={1}
              intensity={2.5}
              color="#ffffff"
              castShadow
            />
            <spotLight
              position={[-10, -10, -10]}
              angle={0.3}
              penumbra={1}
              intensity={3}
              color="#ff0033"
            />
            <Environment preset="studio" environmentIntensity={0.8} />

            <Suspense fallback={<Loader />}>
              <HeadphoneModel />
            </Suspense>
          </Canvas>
        </div>

        {/* Premium Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center justify-center opacity-60">
          <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-red-500 to-transparent animate-[pulse_2s_ease-in-out_infinite]" />
          <span className="text-neutral-500 text-[9px] font-bold tracking-[0.4em] uppercase mt-4">
            Scroll To Explore
          </span>
        </div>
      </div>
    </div>
  );
}
