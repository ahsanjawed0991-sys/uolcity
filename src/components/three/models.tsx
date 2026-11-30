"use client";

/**
 * Procedural, lightweight 3D hardware models built from primitives.
 * No GLB download, no brand logos, no external texture files — all shading is
 * done with materials, vertex colours and emissive geometry, which keeps the
 * bundle tiny and every model well under 1 MB.
 */

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/* ── shared materials ─────────────────────────────────────────── */

const metal = new THREE.MeshStandardMaterial({
  color: "#1b2a44",
  metalness: 0.92,
  roughness: 0.28,
});
const darkPlastic = new THREE.MeshStandardMaterial({
  color: "#0a1120",
  metalness: 0.45,
  roughness: 0.55,
});
const screenGlass = new THREE.MeshStandardMaterial({
  color: "#061024",
  metalness: 0.2,
  roughness: 0.08,
  emissive: new THREE.Color("#0a3b7a"),
  emissiveIntensity: 0.22,
});

/** Blue swirling wallpaper, painted once into a canvas texture. */
export function useWallpaperTexture(kind: "swirl" | "mountain" = "swirl") {
  return useMemo(() => {
    if (typeof document === "undefined") return null;
    const size = 256;
    const c = document.createElement("canvas");
    c.width = size;
    c.height = size;
    const ctx = c.getContext("2d")!;

    if (kind === "swirl") {
      const g = ctx.createLinearGradient(0, 0, size, size);
      g.addColorStop(0, "#02132c");
      g.addColorStop(0.55, "#0a4bb0");
      g.addColorStop(1, "#19c3ff");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, size, size);
      ctx.globalAlpha = 0.55;
      for (let i = 0; i < 26; i++) {
        ctx.beginPath();
        ctx.strokeStyle = i % 2 ? "#8fe6ff" : "#1677ff";
        ctx.lineWidth = 1 + (i % 4) * 0.7;
        const y = (i / 26) * size;
        ctx.moveTo(-10, y);
        ctx.bezierCurveTo(size * 0.32, y - 34, size * 0.62, y + 40, size + 10, y - 10);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    } else {
      // Mountain-lake wallpaper (used on the monitor).
      const sky = ctx.createLinearGradient(0, 0, 0, size * 0.62);
      sky.addColorStop(0, "#0b2a63");
      sky.addColorStop(0.55, "#2b6fd4");
      sky.addColorStop(1, "#f7b267");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, size, size * 0.62);

      // sun
      const sun = ctx.createRadialGradient(size * 0.68, size * 0.42, 2, size * 0.68, size * 0.42, 46);
      sun.addColorStop(0, "rgba(255,236,180,0.95)");
      sun.addColorStop(1, "rgba(255,236,180,0)");
      ctx.fillStyle = sun;
      ctx.fillRect(0, 0, size, size * 0.62);

      // mountains
      const ridge = (baseY: number, color: string, amp: number, seed: number) => {
        ctx.beginPath();
        ctx.moveTo(0, baseY);
        for (let x = 0; x <= size; x += 8) {
          const y =
            baseY -
            Math.abs(Math.sin((x + seed) * 0.021) * amp) -
            Math.abs(Math.cos((x + seed) * 0.047) * amp * 0.45);
          ctx.lineTo(x, y);
        }
        ctx.lineTo(size, size);
        ctx.lineTo(0, size);
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
      };
      ridge(size * 0.63, "#102a4d", 70, 30);
      ridge(size * 0.665, "#0a1b34", 48, 120);

      // lake
      const lake = ctx.createLinearGradient(0, size * 0.64, 0, size);
      lake.addColorStop(0, "#0b3a66");
      lake.addColorStop(1, "#04162e");
      ctx.fillStyle = lake;
      ctx.fillRect(0, size * 0.64, size, size * 0.36);
      for (let i = 0; i < 18; i++) {
        ctx.globalAlpha = 0.16;
        ctx.fillStyle = i % 3 === 0 ? "#8fd6ff" : "#1a5f9c";
        ctx.fillRect(0, size * 0.66 + i * 5, size, 1.6);
      }
      ctx.globalAlpha = 1;
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }, [kind]);
}

/** Slowly spinning RGB fan ring. */
export function RgbFan({
  radius = 0.26,
  speed = 1.4,
  color = "#19c3ff",
  z = 0,
  ...props
}: {
  radius?: number;
  speed?: number;
  color?: string;
  z?: number;
} & React.ComponentProps<"group">) {
  const blade = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (blade.current) blade.current.rotation.z -= dt * speed;
  });
  return (
    <group {...props}>
      <mesh rotation={[0, 0, 0]}>
        <torusGeometry args={[radius, radius * 0.1, 12, 40]} />
        <meshStandardMaterial
          color={color}
          emissive={new THREE.Color(color)}
          emissiveIntensity={2.6}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[0, 0, z]}>
        <ringGeometry args={[radius * 0.18, radius * 0.92, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.14} side={THREE.DoubleSide} />
      </mesh>
      <group ref={blade} position={[0, 0, z]}>
        {Array.from({ length: 7 }).map((_, i) => (
          <mesh
            key={i}
            rotation={[0, 0, (i / 7) * Math.PI * 2]}
            position={[
              Math.cos((i / 7) * Math.PI * 2) * radius * 0.52,
              Math.sin((i / 7) * Math.PI * 2) * radius * 0.52,
              0,
            ]}
          >
            <circleGeometry args={[radius * 0.24, 3]} />
            <meshStandardMaterial
              color="#0c1728"
              emissive={new THREE.Color(color)}
              emissiveIntensity={0.7}
              transparent
              opacity={0.85}
              side={THREE.DoubleSide}
            />
          </mesh>
        ))}
        <mesh>
          <circleGeometry args={[radius * 0.2, 20]} />
          <meshStandardMaterial color="#060d18" metalness={0.8} roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
}

/* ── LAPTOP ───────────────────────────────────────────────────── */

export function Laptop({
  open = true,
  wallpaper = "swirl",
  screenEmissive = 1.1,
  ...props
}: {
  open?: boolean;
  wallpaper?: "swirl" | "mountain";
  screenEmissive?: number;
} & React.ComponentProps<"group">) {
  const tex = useWallpaperTexture(wallpaper);
  return (
    <group {...props}>
      {/* base */}
      <mesh castShadow receiveShadow position={[0, 0, 0]}>
        <boxGeometry args={[2.3, 0.075, 1.55]} />
        <primitive object={metal} attach="material" />
      </mesh>
      {/* keyboard deck */}
      <mesh position={[0, 0.043, -0.02]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.05, 1.2]} />
        <meshStandardMaterial
          color="#071223"
          emissive={new THREE.Color("#0e9fe8")}
          emissiveIntensity={0.38}
          roughness={0.6}
        />
      </mesh>
      {/* keys */}
      <group position={[0, 0.05, -0.12]}>
        {Array.from({ length: 5 }).map((_, r) =>
          Array.from({ length: 14 }).map((_, c) => (
            <mesh key={`${r}-${c}`} position={[-0.86 + c * 0.132, 0, -0.4 + r * 0.105]}>
              <boxGeometry args={[0.105, 0.012, 0.078]} />
              <meshStandardMaterial
                color="#0b1b31"
                emissive={new THREE.Color("#19c3ff")}
                emissiveIntensity={0.55}
                roughness={0.45}
              />
            </mesh>
          )),
        )}
      </group>
      {/* trackpad */}
      <mesh position={[0, 0.045, 0.46]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.75, 0.5]} />
        <meshStandardMaterial color="#16233a" metalness={0.6} roughness={0.3} />
      </mesh>

      {/* lid */}
      <group position={[0, 0.04, -0.76]} rotation={open ? [-0.22, 0, 0] : [-Math.PI / 2.2, 0, 0]}>
        <mesh castShadow position={[0, 0.78, 0]}>
          <boxGeometry args={[2.3, 1.52, 0.055]} />
          <primitive object={metal} attach="material" />
        </mesh>
        {/* display */}
        <mesh position={[0, 0.79, 0.033]}>
          <planeGeometry args={[2.12, 1.34]} />
          {tex ? (
            <meshBasicMaterial map={tex} toneMapped={false} />
          ) : (
            <primitive object={screenGlass} attach="material" />
          )}
        </mesh>
        {/* bezel glow */}
        <mesh position={[0, 0.79, 0.036]}>
          <planeGeometry args={[2.16, 1.38]} />
          <meshBasicMaterial color="#19c3ff" transparent opacity={0.06 * screenEmissive} />
        </mesh>
      </group>

      {/* glow strip under base */}
      <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[2.2, 1.4]} />
        <meshBasicMaterial color="#1677ff" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}

/* ── GAMING TOWER ─────────────────────────────────────────────── */

export function Tower({ ...props }: React.ComponentProps<"group">) {
  return (
    <group {...props}>
      {/* chassis */}
      <mesh castShadow>
        <boxGeometry args={[1.05, 1.75, 1.25]} />
        <meshStandardMaterial color="#070d18" metalness={0.82} roughness={0.28} />
      </mesh>
      {/* side glass */}
      <mesh position={[-0.53, 0.02, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[1.16, 1.6]} />
        <meshStandardMaterial
          color="#0a1830"
          metalness={0.3}
          roughness={0.1}
          transparent
          opacity={0.55}
          emissive={new THREE.Color("#123a6b")}
          emissiveIntensity={0.5}
        />
      </mesh>
      {/* internals */}
      <mesh position={[-0.15, 0.22, -0.1]}>
        <boxGeometry args={[0.6, 0.55, 0.85]} />
        <meshStandardMaterial color="#0d1626" metalness={0.7} roughness={0.35} />
      </mesh>
      <mesh position={[-0.3, 0.5, 0.12]}>
        <boxGeometry args={[0.16, 0.06, 0.62]} />
        <meshStandardMaterial
          color="#160c2c"
          emissive={new THREE.Color("#a855f7")}
          emissiveIntensity={2.2}
        />
      </mesh>

      {/* front RGB fans */}
      {[0.55, 0.05, -0.45].map((y, i) => (
        <RgbFan
          key={y}
          radius={0.24}
          speed={1.1 + i * 0.35}
          color={["#19c3ff", "#a855f7", "#19c3ff"][i]}
          position={[0, y, 0.64]}
        />
      ))}
      {/* rear exhaust */}
      <RgbFan radius={0.19} speed={-1.6} color="#e879f9" position={[-0.32, 0.42, -0.15]} />

      {/* power button + light strip */}
      <mesh position={[0.4, 0.78, 0.64]}>
        <circleGeometry args={[0.055, 20]} />
        <meshStandardMaterial
          color="#19c3ff"
          emissive={new THREE.Color("#19c3ff")}
          emissiveIntensity={3}
          toneMapped={false}
        />
      </mesh>
      <mesh position={[0.53, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[1.2, 0.03]} />
        <meshBasicMaterial color="#1677ff" toneMapped={false} />
      </mesh>
      {/* feet */}
      {[-0.4, 0.4].flatMap((x) =>
        [-0.5, 0.5].map((z) => (
          <mesh key={`${x}-${z}`} position={[x, -0.9, z]}>
            <boxGeometry args={[0.14, 0.08, 0.14]} />
            <meshStandardMaterial color="#05090f" />
          </mesh>
        )),
      )}
    </group>
  );
}

/* ── MONITOR ──────────────────────────────────────────────────── */

export function Monitor({
  width = 2.5,
  height = 1.42,
  ...props
}: { width?: number; height?: number } & React.ComponentProps<"group">) {
  const tex = useWallpaperTexture("mountain");
  return (
    <group {...props}>
      <mesh castShadow>
        <boxGeometry args={[width, height, 0.07]} />
        <meshStandardMaterial color="#0b1526" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0, 0.041]}>
        <planeGeometry args={[width - 0.12, height - 0.12]} />
        {tex ? (
          <meshBasicMaterial map={tex} toneMapped={false} />
        ) : (
          <primitive object={screenGlass} attach="material" />
        )}
      </mesh>
      <mesh position={[0, 0, 0.044]}>
        <planeGeometry args={[width - 0.08, height - 0.08]} />
        <meshBasicMaterial color="#19c3ff" transparent opacity={0.05} />
      </mesh>
      {/* neck + base */}
      <mesh position={[0, -height / 2 - 0.22, -0.02]}>
        <boxGeometry args={[0.16, 0.45, 0.1]} />
        <meshStandardMaterial color="#0e1a2c" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0, -height / 2 - 0.46, 0.1]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.15, 0.55]} />
        <meshStandardMaterial color="#0e1a2c" metalness={0.85} roughness={0.25} side={THREE.DoubleSide} />
      </mesh>
      {/* underglow */}
      <mesh position={[0, -height / 2 - 0.48, 0.1]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.3, 0.7]} />
        <meshBasicMaterial color="#1677ff" transparent opacity={0.18} />
      </mesh>
    </group>
  );
}

/* ── KEYBOARD ─────────────────────────────────────────────────── */

const keyPalette = ["#19c3ff", "#1677ff", "#a855f7", "#14b87a", "#e879f9"];

export function Keyboard({ ...props }: React.ComponentProps<"group">) {
  return (
    <group {...props}>
      <mesh castShadow>
        <boxGeometry args={[3.0, 0.16, 1.15]} />
        <meshStandardMaterial color="#080f1c" metalness={0.75} roughness={0.35} />
      </mesh>
      {Array.from({ length: 5 }).map((_, row) =>
        Array.from({ length: 16 }).map((_, col) => {
          const hue = keyPalette[(row * 16 + col) % keyPalette.length];
          return (
            <mesh key={`${row}-${col}`} position={[-1.38 + col * 0.184, 0.1, -0.4 + row * 0.19]}>
              <boxGeometry args={[0.155, 0.05, 0.155]} />
              <meshStandardMaterial
                color="#0d1728"
                emissive={new THREE.Color(hue)}
                emissiveIntensity={1.5}
                roughness={0.5}
              />
            </mesh>
          );
        }),
      )}
      <mesh position={[0, 0.02, 0.66]} rotation={[0, 0, 0]}>
        <boxGeometry args={[3.02, 0.04, 0.1]} />
        <meshStandardMaterial color="#19c3ff" emissive={new THREE.Color("#19c3ff")} emissiveIntensity={2} />
      </mesh>
    </group>
  );
}

/* ── MOUSE ────────────────────────────────────────────────────── */

export function Mouse({ ...props }: React.ComponentProps<"group">) {
  const shape = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-0.32, 0);
    s.bezierCurveTo(-0.32, 0.42, -0.16, 0.62, 0, 0.62);
    s.bezierCurveTo(0.16, 0.62, 0.32, 0.42, 0.32, 0);
    s.bezierCurveTo(0.32, -0.45, 0.16, -0.66, 0, -0.66);
    s.bezierCurveTo(-0.16, -0.66, -0.32, -0.45, -0.32, 0);
    return s;
  }, []);

  return (
    <group {...props}>
      <mesh castShadow rotation={[0, 0, 0]} scale={[1, 1, 1]}>
        <extrudeGeometry
          args={[shape, { depth: 0.34, bevelEnabled: true, bevelSize: 0.07, bevelThickness: 0.09, bevelSegments: 4, curveSegments: 18 }]}
        />
        <meshStandardMaterial color="#0a1220" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.05, 0.4]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.5, 0.05]} />
        <meshBasicMaterial color="#19c3ff" toneMapped={false} />
      </mesh>
      <mesh position={[0, 0.02, 0.44]}>
        <ringGeometry args={[0.3, 0.34, 32]} />
        <meshBasicMaterial color="#1677ff" transparent opacity={0.55} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, 0.03, -0.2]} rotation={[-Math.PI / 2, 0, 0]} scale={[1, 1.9, 1]}>
        <ringGeometry args={[0.24, 0.26, 30]} />
        <meshBasicMaterial color="#a855f7" toneMapped={false} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

/* ── HEADSET ──────────────────────────────────────────────────── */

export function Headset({ ...props }: React.ComponentProps<"group">) {
  return (
    <group {...props}>
      {/* headband */}
      <mesh castShadow rotation={[0, 0, Math.PI / 2]} position={[0, 0.34, 0]}>
        <torusGeometry args={[0.72, 0.075, 14, 44, Math.PI]} />
        <meshStandardMaterial color="#0b1424" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* ear cups */}
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 0.72, -0.16, 0]}>
          <mesh castShadow rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.36, 0.36, 0.22, 30]} />
            <meshStandardMaterial color="#0a1220" metalness={0.65} roughness={0.35} />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]} position={[s * 0.12, 0, 0]}>
            <torusGeometry args={[0.29, 0.035, 10, 32]} />
            <meshStandardMaterial
              color="#19c3ff"
              emissive={new THREE.Color("#19c3ff")}
              emissiveIntensity={2.4}
              toneMapped={false}
            />
          </mesh>
          <mesh rotation={[0, 0, Math.PI / 2]} position={[s * 0.13, 0, 0]}>
            <circleGeometry args={[0.26, 28]} />
            <meshStandardMaterial
              color="#101c30"
              emissive={new THREE.Color("#1677ff")}
              emissiveIntensity={0.5}
            />
          </mesh>
        </group>
      ))}
      {/* mic boom */}
      <mesh position={[-0.66, -0.44, 0.3]} rotation={[0.4, 0, 0.5]}>
        <cylinderGeometry args={[0.028, 0.028, 0.5, 10]} />
        <meshStandardMaterial color="#1a2740" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[-0.5, -0.68, 0.42]}>
        <sphereGeometry args={[0.07, 14, 14]} />
        <meshStandardMaterial
          color="#19c3ff"
          emissive={new THREE.Color("#19c3ff")}
          emissiveIntensity={1.6}
        />
      </mesh>
    </group>
  );
}

/* ── SOFT PEDESTAL ────────────────────────────────────────────── */

export function Pedestal({ radius = 2.2, y = -0.9 }: { radius?: number; y?: number }) {
  return (
    <group position={[0, y, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[radius, 64]} />
        <meshStandardMaterial
          color="#061024"
          metalness={0.85}
          roughness={0.18}
          transparent
          opacity={0.92}
        />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]}>
        <ringGeometry args={[radius * 0.62, radius * 0.66, 64]} />
        <meshBasicMaterial color="#1677ff" transparent opacity={0.5} toneMapped={false} />
      </mesh>
    </group>
  );
}

export function ModelByKind({
  kind,
  ...props
}: { kind: "laptop" | "tower" | "monitor" | "keyboard" | "mouse" | "headset" } & React.ComponentProps<"group">) {
  switch (kind) {
    case "laptop":
      return <Laptop {...props} />;
    case "tower":
      return <Tower {...props} />;
    case "monitor":
      return <Monitor {...props} />;
    case "keyboard":
      return <Keyboard {...props} />;
    case "mouse":
      return <Mouse {...props} />;
    case "headset":
      return <Headset {...props} />;
  }
}
