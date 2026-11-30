"use client";

import { Suspense, useRef, useState } from "react";
import { Canvas, useFrame }

from "@react-three/fiber";
import { Float, PerspectiveCamera, Sparkles } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import {
  Headset,
  Keyboard,
  Laptop,
  Monitor,
  Mouse,
  Pedestal,
  Tower,
} from "./models";

function Rig({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useFrame((state, dt) => {
    if (!group.current) return;
    const px = state.pointer.x;
    const py = state.pointer.y;
    // parallax towards the pointer, capped so it stays subtle
    setPointer((p) => ({
      x: p.x + (px * 0.16 - p.x) * Math.min(1, dt * 3),
      y: p.y + (py * 0.1 - p.y) * Math.min(1, dt * 3),
    }));
    group.current.rotation.y = -0.12 + Math.sin(state.clock.elapsedTime * 0.12) * 0.1 + pointer.x;
    group.current.rotation.x = 0.02 + pointer.y * 0.5;
  });

  return <group ref={group}>{children}</group>;
}

function SceneContents({ reduced }: { reduced: boolean }) {
  const rot = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (rot.current && !reduced) {
      rot.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.04;
    }
  });

  return (
    <group ref={rot} position={[0.15, -0.1, 0]}>
      {/* laptop — left, hero of the scene */}
      <Float speed={reduced ? 0 : 1.1} rotationIntensity={0.14} floatIntensity={0.35}>
        <Laptop position={[-1.55, 0.25, 0.35]} rotation={[0, 0.32, 0]} scale={1.02} />
      </Float>

      {/* gaming tower — centre back */}
      <Float speed={reduced ? 0 : 1.25} rotationIntensity={0.1} floatIntensity={0.3}>
        <Tower position={[0.5, 0.72, -0.95]} rotation={[0, -0.36, 0]} scale={0.92} />
      </Float>

      {/* monitor — right, mountain wallpaper */}
      <Float speed={reduced ? 0 : 1.05} rotationIntensity={0.08} floatIntensity={0.25}>
        <Monitor position={[2.55, 0.5, -0.5]} rotation={[0, -0.36, 0]} scale={0.95} />
      </Float>

      {/* RGB keyboard — front right */}
      <Float speed={reduced ? 0 : 1.4} rotationIntensity={0.06} floatIntensity={0.2}>
        <Keyboard position={[1.15, -0.72, 1.35]} rotation={[0, -0.16, 0]} scale={0.82} />
      </Float>

      {/* mouse */}
      <Float speed={reduced ? 0 : 1.6} rotationIntensity={0.2} floatIntensity={0.35}>
        <Mouse position={[-0.35, -0.78, 1.55]} rotation={[Math.PI / 2, 0, -0.25]} scale={0.72} />
      </Float>

      {/* headset — far right */}
      <Float speed={reduced ? 0 : 1.2} rotationIntensity={0.2} floatIntensity={0.4}>
        <Headset position={[3.95, -0.35, 0.4]} rotation={[0, -0.5, 0.06]} scale={0.78} />
      </Float>

      <Pedestal radius={4.2} y={-1.02} />
      {!reduced && (
        <Sparkles count={40} scale={[9, 3.5, 5]} size={2.4} speed={0.25} color="#69d6ff" position={[0.4, 0.6, 0]} />
      )}
    </group>
  );
}

export default function HeroScene({
  reduced = false,
  active = true,
}: {
  reduced?: boolean;
  active?: boolean;
}) {
  return (
    <Canvas
      dpr={[1, 1.6]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      shadows={false}
      camera={{ position: [0, 0.5, 8.2], fov: 38 }}
      style={{ pointerEvents: "none" }}
      frameloop={reduced || !active ? "never" : "always"}
    >
      <color attach="background" args={["#030b1e"]} />
      <fog attach="fog" args={["#040f26", 9, 19]} />
      <PerspectiveCamera makeDefault position={[0, 0.5, 8.2]} fov={38} />

      {/* cool ambient + neon rim lights */}
      <ambientLight intensity={0.45} color="#5b8dd6" />
      <directionalLight position={[4, 6, 5]} intensity={1.5} color="#cfe6ff" />
      <pointLight position={[-5, 1.5, 2.5]} intensity={38} color="#19c3ff" distance={16} />
      <pointLight position={[5, 0.5, 1]} intensity={30} color="#a855f7" distance={16} />
      <pointLight position={[0.6, 2.4, -2.5]} intensity={26} color="#1677ff" distance={14} />
      <spotLight position={[0, 6, 3]} angle={0.7} penumbra={1} intensity={40} color="#8fb9ff" />

      <Suspense fallback={null}>
        <Rig>
          <SceneContents reduced={reduced} />
        </Rig>
        {!reduced && (
          <EffectComposer multisampling={0} enableNormalPass={false}>
            <Bloom
              intensity={0.85}
              luminanceThreshold={0.55}
              luminanceSmoothing={0.7}
              mipmapBlur
              radius={0.72}
            />
            <Vignette eskil={false} offset={0.2} darkness={0.62} />
          </EffectComposer>
        )}
      </Suspense>
    </Canvas>
  );
}
