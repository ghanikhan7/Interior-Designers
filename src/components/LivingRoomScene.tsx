"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Html,
  OrbitControls,
  RoundedBox,
} from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";

export type CameraViewId = "overview" | "lounge" | "fireplace" | "lighting";
export type HotspotId = "sofa" | "table" | "fireplace" | "chandelier" | "wall";

interface LivingRoomSceneProps {
  activeView: CameraViewId;
  activeHotspot: HotspotId | null;
  onSelectHotspot: (id: HotspotId | null) => void;
  scrollProgress: number;
  hotspotLabels: Record<HotspotId, string>;
}

const CAMERA_PRESETS: Record<
  CameraViewId,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  overview: { pos: [5.4, 2.75, 6.2], target: [0.0, 1.15, -0.4] },
  lounge: { pos: [3.2, 1.75, 4.3], target: [-0.2, 0.8, 0.4] },
  fireplace: { pos: [1.1, 1.65, 3.8], target: [0.0, 1.35, -3.1] },
  lighting: { pos: [3.6, 2.95, 3.6], target: [0.0, 2.45, -0.2] },
};

const HOTSPOT_COORDS: Record<HotspotId, [number, number, number]> = {
  sofa: [-0.3, 1.15, 1.05],
  table: [0.25, 0.65, -0.55],
  fireplace: [0.0, 1.6, -2.85],
  chandelier: [0.0, 2.75, -0.35],
  wall: [2.75, 1.85, -3.05],
};

function CameraRig({
  activeView,
  scrollProgress,
}: {
  activeView: CameraViewId;
  scrollProgress: number;
}) {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { camera } = useThree();
  const isUserInteracting = useRef(false);
  const lastViewRef = useRef<CameraViewId>(activeView);
  const transitionAlpha = useRef(1);

  const desiredPos = useMemo(() => new THREE.Vector3(), []);
  const desiredTarget = useMemo(() => new THREE.Vector3(), []);

  if (lastViewRef.current !== activeView) {
    lastViewRef.current = activeView;
    transitionAlpha.current = 0;
  }

  useFrame((_, delta) => {
    const preset = CAMERA_PRESETS[activeView];
    const scrollOffsetZ = scrollProgress * 1.15;
    const scrollOffsetY = scrollProgress * 0.45;

    desiredPos.set(
      preset.pos[0],
      preset.pos[1] + scrollOffsetY,
      preset.pos[2] + scrollOffsetZ
    );
    desiredTarget.set(preset.target[0], preset.target[1], preset.target[2]);

    if (!isUserInteracting.current) {
      const speed = Math.min(1, delta * 3.2);
      if (transitionAlpha.current < 0.99 || scrollProgress > 0.001) {
        camera.position.lerp(desiredPos, speed);
        transitionAlpha.current = THREE.MathUtils.lerp(
          transitionAlpha.current,
          1,
          speed
        );
      }
      if (controlsRef.current) {
        controlsRef.current.target.lerp(desiredTarget, speed);
        controlsRef.current.update();
      }
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enablePan={false}
      enableZoom={false}
      enableDamping
      dampingFactor={0.06}
      minPolarAngle={Math.PI / 3.4}
      maxPolarAngle={Math.PI / 2.15}
      minAzimuthAngle={-Math.PI / 3.2}
      maxAzimuthAngle={Math.PI / 2.4}
      onStart={() => {
        isUserInteracting.current = true;
      }}
      onEnd={() => {
        isUserInteracting.current = false;
      }}
    />
  );
}

function HearthEmberGlow() {
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame(({ clock }) => {
    if (lightRef.current) {
      const t = clock.getElapsedTime();
      lightRef.current.intensity = 1.65 + Math.sin(t * 3.2) * 0.18 + Math.cos(t * 5.7) * 0.08;
    }
  });

  return (
    <group position={[0, 0.56, -2.95]}>
      {/* Recessed firebox */}
      <mesh position={[0, 0.14, -0.05]}>
        <boxGeometry args={[1.65, 0.34, 0.25]} />
        <meshStandardMaterial color="#181614" roughness={0.95} />
      </mesh>
      {/* Glowing linear flame strip */}
      <mesh position={[0, 0.06, 0.02]}>
        <boxGeometry args={[1.28, 0.06, 0.08]} />
        <meshStandardMaterial
          color="#ff9944"
          emissive="#ff7b29"
          emissiveIntensity={2.6}
          roughness={0.3}
        />
      </mesh>
      <pointLight
        ref={lightRef}
        position={[0, 0.2, 0.3]}
        color="#ffb36b"
        intensity={1.65}
        distance={5.5}
        decay={2}
      />
    </group>
  );
}

function FlutedWalnutPanel({
  position,
  width = 2.0,
  height = 3.7,
  slatCount = 18,
}: {
  position: [number, number, number];
  width?: number;
  height?: number;
  slatCount?: number;
}) {
  const slats = useMemo(() => {
    const arr: number[] = [];
    const step = width / slatCount;
    for (let i = 0; i < slatCount; i++) {
      arr.push(-width / 2 + step * (i + 0.5));
    }
    return arr;
  }, [width, slatCount]);

  return (
    <group position={position}>
      {/* Backing dark shadow board */}
      <mesh position={[0, 0, -0.03]}>
        <boxGeometry args={[width, height, 0.02]} />
        <meshStandardMaterial color="#271c14" roughness={0.9} />
      </mesh>
      {/* Fluted American Walnut slats */}
      {slats.map((x, idx) => (
        <mesh key={idx} position={[x, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[(width / slatCount) * 0.62, height, 0.055]} />
          <meshStandardMaterial
            color="#563e2c"
            roughness={0.58}
            metalness={0.05}
          />
        </mesh>
      ))}
    </group>
  );
}

function ArchitecturalRoom() {
  return (
    <group>
      {/* Honed Travertine Limestone Floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[11, 10]} />
        <meshStandardMaterial
          color="#dfd4c3"
          roughness={0.52}
          metalness={0.04}
        />
      </mesh>

      {/* Subtle architectural floor stone joints */}
      {[-2.5, 0, 2.5].map((x) => (
        <mesh key={`gx-${x}`} position={[x, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[0.014, 9.5]} />
          <meshStandardMaterial color="#c6b8a3" roughness={0.8} />
        </mesh>
      ))}
      {[-2.2, 0.3, 2.8].map((z) => (
        <mesh key={`gz-${z}`} position={[0, 0.002, z]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[10.5, 0.014]} />
          <meshStandardMaterial color="#c6b8a3" roughness={0.8} />
        </mesh>
      ))}

      {/* Back Architectural Wall (Limewash Ivory) */}
      <mesh position={[0, 2.0, -3.35]} receiveShadow>
        <boxGeometry args={[10.8, 4.1, 0.25]} />
        <meshStandardMaterial color="#ede5d8" roughness={0.88} />
      </mesh>

      {/* Fluted Walnut Wings flanking the Fireplace */}
      <FlutedWalnutPanel position={[-2.75, 1.95, -3.18]} width={2.35} height={3.85} slatCount={20} />
      <FlutedWalnutPanel position={[2.75, 1.95, -3.18]} width={2.35} height={3.85} slatCount={20} />

      {/* Monolith Sand-Limestone Fireplace Chimney */}
      <mesh position={[0, 2.05, -3.05]} castShadow receiveShadow>
        <boxGeometry args={[2.3, 3.9, 0.45]} />
        <meshStandardMaterial color="#d8cbb8" roughness={0.62} metalness={0.03} />
      </mesh>

      {/* Floating Travertine Hearth Bench */}
      <RoundedBox
        args={[4.2, 0.24, 0.72]}
        radius={0.025}
        smoothness={4}
        position={[0, 0.32, -2.92]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#e7dfd1" roughness={0.45} />
      </RoundedBox>

      {/* Glowing Fireplace Ember */}
      <HearthEmberGlow />

      {/* Recessed Architectural Wall Cove Light Strip */}
      <mesh position={[0, 3.88, -3.16]}>
        <boxGeometry args={[8.5, 0.04, 0.08]} />
        <meshStandardMaterial
          color="#fff1d6"
          emissive="#ffe2b3"
          emissiveIntensity={2.2}
        />
      </mesh>

      {/* Right Side Wall with Minimalist Plaster Relief Artwork */}
      <mesh position={[4.4, 2.0, 0.2]} receiveShadow>
        <boxGeometry args={[0.25, 4.1, 7.6]} />
        <meshStandardMaterial color="#f0e9dd" roughness={0.9} />
      </mesh>

      {/* Minimalist Textured Artwork + Bronze Frame */}
      <group position={[4.24, 1.85, -0.5]} rotation={[0, -Math.PI / 2, 0]}>
        <mesh castShadow>
          <boxGeometry args={[1.65, 2.05, 0.05]} />
          <meshStandardMaterial color="#3c2f25" roughness={0.5} metalness={0.3} />
        </mesh>
        <mesh position={[0, 0, 0.03]}>
          <boxGeometry args={[1.52, 1.92, 0.02]} />
          <meshStandardMaterial color="#dfd4c2" roughness={0.92} />
        </mesh>
        {/* Sculptural Plaster Arc Relief */}
        <mesh position={[-0.15, 0.1, 0.05]}>
          <torusGeometry args={[0.38, 0.06, 16, 48, Math.PI * 1.35]} />
          <meshStandardMaterial color="#c9baa4" roughness={0.85} />
        </mesh>
        {/* Bronze Picture Light */}
        <mesh position={[0, 1.14, 0.12]}>
          <cylinderGeometry args={[0.018, 0.018, 0.65, 12]} />
          <meshStandardMaterial color="#b28d59" roughness={0.3} metalness={0.85} />
        </mesh>
      </group>

      {/* Left Architectural Floor-to-Ceiling Window Wall */}
      <group position={[-4.35, 2.0, 0.1]}>
        {/* Outer Sunlit Warm Sky Plane */}
        <mesh position={[-0.4, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[7.4, 4.2]} />
          <meshStandardMaterial
            color="#fff6e6"
            emissive="#ffefd1"
            emissiveIntensity={1.15}
          />
        </mesh>
        {/* Charcoal Window Mullions */}
        {[-3.2, -1.6, 0, 1.6, 3.2].map((z, idx) => (
          <mesh key={idx} position={[0, 0, z]} castShadow>
            <boxGeometry args={[0.14, 4.0, 0.09]} />
            <meshStandardMaterial color="#23211e" roughness={0.45} metalness={0.5} />
          </mesh>
        ))}
        {/* Horizontal Transom */}
        <mesh position={[0, 1.15, 0]}>
          <boxGeometry args={[0.14, 0.08, 6.8]} />
          <meshStandardMaterial color="#23211e" roughness={0.45} metalness={0.5} />
        </mesh>
        <mesh position={[0, -1.96, 0]}>
          <boxGeometry args={[0.2, 0.1, 6.8]} />
          <meshStandardMaterial color="#23211e" roughness={0.45} metalness={0.5} />
        </mesh>
      </group>

      {/* Architectural Ceiling */}
      <mesh position={[0, 4.02, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[10.5, 9.5]} />
        <meshStandardMaterial color="#f5f0e7" roughness={0.92} />
      </mesh>
    </group>
  );
}

function LuxuryFurniture() {
  return (
    <group>
      {/* Hand-Knotted Ivory & Sand Wool Area Rug */}
      <RoundedBox
        args={[5.2, 0.035, 3.7]}
        radius={0.015}
        smoothness={3}
        position={[0.1, 0.02, 0.05]}
        receiveShadow
      >
        <meshStandardMaterial color="#ebe2d4" roughness={0.96} />
      </RoundedBox>

      {/* Sculptural Curved Ivory Bouclé Sofa */}
      <group position={[-0.25, 0, 1.15]}>
        {/* Solid Walnut Plinth Base */}
        <RoundedBox
          args={[3.35, 0.14, 1.12]}
          radius={0.04}
          smoothness={4}
          position={[0, 0.11, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#4c3626" roughness={0.55} />
        </RoundedBox>

        {/* Main Deep Bouclé Seat Cushion */}
        <RoundedBox
          args={[3.28, 0.28, 1.08]}
          radius={0.1}
          smoothness={5}
          position={[0, 0.31, 0.02]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#f2ece1" roughness={0.92} />
        </RoundedBox>

        {/* Curved Organic Backrest */}
        <RoundedBox
          args={[3.22, 0.56, 0.3]}
          radius={0.13}
          smoothness={5}
          position={[0, 0.62, 0.42]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#f2ece1" roughness={0.92} />
        </RoundedBox>

        {/* Sculpted Armrests */}
        <RoundedBox
          args={[0.32, 0.44, 1.02]}
          radius={0.12}
          smoothness={5}
          position={[-1.56, 0.52, 0.06]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#f2ece1" roughness={0.92} />
        </RoundedBox>
        <RoundedBox
          args={[0.32, 0.44, 1.02]}
          radius={0.12}
          smoothness={5}
          position={[1.56, 0.52, 0.06]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#f2ece1" roughness={0.92} />
        </RoundedBox>

        {/* Tailored Linen & Taupe Accent Pillows */}
        <RoundedBox
          args={[0.52, 0.42, 0.18]}
          radius={0.07}
          smoothness={4}
          position={[-1.12, 0.62, 0.22]}
          rotation={[0.14, 0.22, -0.05]}
          castShadow
        >
          <meshStandardMaterial color="#c9b8a1" roughness={0.94} />
        </RoundedBox>
        <RoundedBox
          args={[0.48, 0.38, 0.17]}
          radius={0.07}
          smoothness={4}
          position={[1.08, 0.6, 0.22]}
          rotation={[0.14, -0.25, 0.06]}
          castShadow
        >
          <meshStandardMaterial color="#7d6652" roughness={0.92} />
        </RoundedBox>
        <RoundedBox
          args={[0.44, 0.34, 0.16]}
          radius={0.07}
          smoothness={4}
          position={[0.68, 0.58, 0.26]}
          rotation={[0.18, -0.1, 0]}
          castShadow
        >
          <meshStandardMaterial color="#e5dac8" roughness={0.94} />
        </RoundedBox>
      </group>

      {/* Sculptural Lounge Armchair (Walnut & Sand Linen) */}
      <group position={[2.25, 0, -0.15]} rotation={[0, -Math.PI / 2.6, 0]}>
        <RoundedBox
          args={[0.92, 0.16, 0.9]}
          radius={0.06}
          smoothness={4}
          position={[0, 0.34, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#dfd3c2" roughness={0.9} />
        </RoundedBox>
        <RoundedBox
          args={[0.9, 0.5, 0.24]}
          radius={0.09}
          smoothness={4}
          position={[0, 0.62, 0.34]}
          castShadow
        >
          <meshStandardMaterial color="#dfd3c2" roughness={0.9} />
        </RoundedBox>
        {/* Walnut Chair Legs */}
        {[
          [-0.36, 0.16, -0.34],
          [0.36, 0.16, -0.34],
          [-0.36, 0.16, 0.34],
          [0.36, 0.16, 0.34],
        ].map(([x, y, z], idx) => (
          <mesh key={idx} position={[x, y, z]} castShadow>
            <cylinderGeometry args={[0.028, 0.02, 0.32, 12]} />
            <meshStandardMaterial color="#4a3425" roughness={0.5} />
          </mesh>
        ))}
      </group>

      {/* Monolith Travertine & Fluted Walnut Coffee Table */}
      <group position={[0.15, 0, -0.55]}>
        {/* Sculptural Cylinder Bases */}
        <mesh position={[-0.45, 0.18, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.24, 0.26, 0.36, 28]} />
          <meshStandardMaterial color="#543c2b" roughness={0.58} />
        </mesh>
        <mesh position={[0.45, 0.18, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.24, 0.26, 0.36, 28]} />
          <meshStandardMaterial color="#a98654" roughness={0.35} metalness={0.78} />
        </mesh>
        {/* Honed Roman Travertine Top */}
        <RoundedBox
          args={[1.85, 0.09, 1.05]}
          radius={0.04}
          smoothness={5}
          position={[0, 0.39, 0]}
          castShadow
          receiveShadow
        >
          <meshStandardMaterial color="#e6dccb" roughness={0.42} metalness={0.04} />
        </RoundedBox>

        {/* Styled Art Books & Ceramic Vessel */}
        <mesh position={[-0.45, 0.46, 0.12]} rotation={[0, 0.18, 0]} castShadow>
          <boxGeometry args={[0.38, 0.045, 0.28]} />
          <meshStandardMaterial color="#2e2b27" roughness={0.7} />
        </mesh>
        <mesh position={[-0.44, 0.5, 0.11]} rotation={[0, 0.06, 0]} castShadow>
          <boxGeometry args={[0.32, 0.035, 0.24]} />
          <meshStandardMaterial color="#d9ccba" roughness={0.75} />
        </mesh>
        {/* Sculptural Ceramic Vase */}
        <mesh position={[0.38, 0.58, -0.08]} castShadow>
          <cylinderGeometry args={[0.06, 0.13, 0.3, 24]} />
          <meshStandardMaterial color="#f5efe6" roughness={0.72} />
        </mesh>
        {/* Brushed Bronze Bowl */}
        <mesh position={[0.06, 0.47, -0.18]} castShadow>
          <cylinderGeometry args={[0.14, 0.08, 0.07, 24]} />
          <meshStandardMaterial color="#b28d59" roughness={0.3} metalness={0.85} />
        </mesh>
      </group>

      {/* Linear Brushed Bronze & Alabaster Pendant Chandelier */}
      <group position={[0.05, 2.78, -0.45]}>
        {/* Suspension Rods */}
        <mesh position={[-0.65, 0.62, 0]}>
          <cylinderGeometry args={[0.008, 0.008, 1.24, 8]} />
          <meshStandardMaterial color="#b28d59" roughness={0.3} metalness={0.85} />
        </mesh>
        <mesh position={[0.65, 0.62, 0]}>
          <cylinderGeometry args={[0.008, 0.008, 1.24, 8]} />
          <meshStandardMaterial color="#b28d59" roughness={0.3} metalness={0.85} />
        </mesh>
        {/* Main Horizontal Bronze Bar */}
        <mesh rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.025, 0.025, 1.95, 16]} />
          <meshStandardMaterial color="#b28d59" roughness={0.28} metalness={0.88} />
        </mesh>
        {/* Warm Alabaster Glowing Spheres */}
        {[-0.78, -0.26, 0.26, 0.78].map((x, idx) => (
          <mesh key={idx} position={[x, -0.08, 0]}>
            <sphereGeometry args={[0.1, 20, 20]} />
            <meshStandardMaterial
              color="#fff6e6"
              emissive="#ffe0b2"
              emissiveIntensity={1.9}
              roughness={0.35}
            />
          </mesh>
        ))}
        <pointLight
          position={[0, -0.25, 0]}
          color="#ffe6c4"
          intensity={1.5}
          distance={7}
          decay={2}
        />
      </group>

      {/* Architectural Potted Olive Tree in Sunlit Corner */}
      <group position={[-3.15, 0, -2.15]}>
        {/* Travertine Stone Planter */}
        <mesh position={[0, 0.34, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[0.34, 0.28, 0.68, 24]} />
          <meshStandardMaterial color="#ded3c3" roughness={0.75} />
        </mesh>
        {/* Trunk */}
        <mesh position={[0, 1.05, 0]} rotation={[0.08, 0, -0.06]} castShadow>
          <cylinderGeometry args={[0.04, 0.065, 1.05, 10]} />
          <meshStandardMaterial color="#5b4838" roughness={0.9} />
        </mesh>
        {/* Organic Olive Canopy Clusters */}
        {[
          [0.05, 1.72, 0.02, 0.44],
          [-0.24, 1.56, 0.16, 0.32],
          [0.26, 1.6, -0.12, 0.3],
          [-0.08, 1.98, -0.08, 0.28],
        ].map(([x, y, z, r], idx) => (
          <mesh key={idx} position={[x, y, z]} castShadow>
            <dodecahedronGeometry args={[r, 1]} />
            <meshStandardMaterial color="#68735b" roughness={0.85} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function InteractiveHotspots({
  activeHotspot,
  onSelectHotspot,
  hotspotLabels,
}: {
  activeHotspot: HotspotId | null;
  onSelectHotspot: (id: HotspotId | null) => void;
  hotspotLabels: Record<HotspotId, string>;
}) {
  const entries = Object.entries(HOTSPOT_COORDS) as [
    HotspotId,
    [number, number, number]
  ][];

  return (
    <>
      {entries.map(([id, pos]) => {
        const isActive = activeHotspot === id;
        return (
          <Html
            key={id}
            position={pos}
            center
            distanceFactor={8.5}
            zIndexRange={[10, 0]}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectHotspot(isActive ? null : id);
              }}
              aria-label={hotspotLabels[id]}
              className="group relative flex items-center justify-center focus:outline-none"
            >
              <span
                className={`absolute h-7 w-7 rounded-full border transition-all duration-500 ${
                  isActive
                    ? "scale-125 border-[#F7F3EC] bg-[#A88452]/40"
                    : "border-[#F7F3EC]/70 bg-[#1A1917]/30 group-hover:scale-125"
                }`}
              />
              <span
                className={`relative h-3 w-3 rounded-full border border-[#F7F3EC] shadow-md transition-colors ${
                  isActive
                    ? "bg-[#F7F3EC]"
                    : "bg-[#A88452] group-hover:bg-[#F7F3EC]"
                }`}
              />
              <span className="pointer-events-none absolute top-full mt-2 whitespace-nowrap rounded-full bg-[#1A1917]/85 px-2.5 py-1 text-[11px] font-medium tracking-wide text-[#F7F3EC] opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                {hotspotLabels[id]}
              </span>
            </button>
          </Html>
        );
      })}
    </>
  );
}

export default function LivingRoomScene({
  activeView,
  activeHotspot,
  onSelectHotspot,
  scrollProgress,
  hotspotLabels,
}: LivingRoomSceneProps) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.75]}
      camera={{ position: [5.4, 2.75, 6.2], fov: 40, near: 0.1, far: 40 }}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.05,
        powerPreference: "high-performance",
      }}
      onPointerMissed={() => onSelectHotspot(null)}
      className="h-full w-full cursor-grab active:cursor-grabbing"
    >
      <color attach="background" args={["#e8dfd2"]} />
      <fog attach="fog" args={["#e8dfd2", 12, 24]} />

      {/* Warm Architectural Daylight & Fill Lighting */}
      <ambientLight intensity={0.62} color="#fff7eb" />
      <directionalLight
        position={[-5.5, 5.2, 2.4]}
        intensity={1.75}
        color="#fff1d9"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={0.5}
        shadow-camera-far={20}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-bias={-0.0005}
      />
      <directionalLight
        position={[4, 3.5, 4]}
        intensity={0.45}
        color="#f5e6d3"
      />

      <Environment preset="apartment" environmentIntensity={0.38} />

      <ArchitecturalRoom />
      <LuxuryFurniture />

      <ContactShadows
        position={[0, 0.01, 0]}
        opacity={0.36}
        scale={11}
        blur={2.1}
        far={3.5}
        color="#3b2b1f"
      />

      <InteractiveHotspots
        activeHotspot={activeHotspot}
        onSelectHotspot={onSelectHotspot}
        hotspotLabels={hotspotLabels}
      />

      <CameraRig activeView={activeView} scrollProgress={scrollProgress} />
    </Canvas>
  );
}
