"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { ModelByKind, Pedestal } from "./models";

export type StageKind = "laptop" | "tower" | "monitor" | "keyboard" | "mouse" | "headset";

/** Distance / height tuned per model so each fills its card nicely. */
const framing: Record<StageKind, { position: [number, number, number]; scale: number; fov: number }> = {
  laptop: { position: [0, 1.9, 4.6], scale: 1.05, fov: 34 },
  tower: { position: [0, 1.6, 4.4], scale: 1.25, fov: 34 },
  monitor: { position: [0, 1.7, 4.6], scale: 1.1, fov: 34 },
  keyboard: { position: [0, 2.4, 4.4], scale: 1.05, fov: 36 },
  mouse: { position: [0, 2.4, 3.6], scale: 1.35, fov: 34 },
  headset: { position: [0, 1.4, 3.9], scale: 1.2, fov: 34 },
};

function Spin({
  kind,
  interactive,
}: {
  kind: StageKind;
  interactive: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!group.current || interactive) return;
    group.current.rotation.y = state.clock.elapsedTime * 0.32;
  });
  return (
    <group ref={group}>
      <Float speed={1.3} rotationIntensity={0.12} floatIntensity={0.22}>
        <ModelByKind kind={kind} scale={kind === "headset" ? 0.95 : 0.9} position={[0, 0.05, 0]} />
      </Float>
      <Pedestal radius={2.4} y={-0.95} />
    </group>
  );
}

export default function ModelStage({
  kind,
  interactive = false,
}: {
  kind: StageKind;
  interactive?: boolean;
}) {
  const f = framing[kind];
  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      camera={{ position: f.position, fov: f.fov }}
      style={{ touchAction: "pan-y" }}
    >
      <ambientLight intensity={0.6} color="#6f9be0" />
      <directionalLight position={[3, 6, 4]} intensity={1.6} color="#e2f1ff" />
      <pointLight position={[-3.5, 1.5, 2]} intensity={26} color="#19c3ff" distance={12} />
      <pointLight position={[3.5, 1, 2]} intensity={20} color="#a855f7" distance={12} />
      <fog attach="fog" args={["#04101f", 9, 16]} />
      <group scale={f.scale}>
        <Spin kind={kind} interactive={interactive} />
      </group>
      {interactive && (
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          minPolarAngle={0.9}
          maxPolarAngle={1.7}
          autoRotate={false}
        />
      )}
    </Canvas>
  );
}
