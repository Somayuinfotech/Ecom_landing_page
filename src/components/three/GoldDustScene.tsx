import React, { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, Sparkles } from "@react-three/drei";
import * as THREE from "three";

const GEM_DEPTH = -1.5;

/** Faceted gold gems turning on the strip's column dividers, in a haze of gold dust. */
const Gems: React.FC = () => {
  const group = useRef<THREE.Group>(null);
  const { viewport, camera, size } = useThree();
  // World units per CSS pixel at the gems' depth, and the strip's content width (max-w-7xl, lg padding).
  const unit = viewport.getCurrentViewport(camera, [0, 0, GEM_DEPTH]).width / size.width;
  const content = Math.min(size.width, 1280) - 64;
  const material = useMemo(
    () => new THREE.MeshPhysicalMaterial({ color: "#F0C46E", metalness: 1, roughness: 0.22, flatShading: true, clearcoat: 1, envMapIntensity: 2.4 }),
    []
  );
  // Columns divide the strip into quarters; the gems sit on the lines between them.
  const gems = useMemo(
    () =>
      [0.25, 0.5, 0.75].map((f, i) => ({ p: [(f - 0.5) * content * unit, i % 2 ? 0.35 : -0.3, GEM_DEPTH], s: 0.22 + (i % 2) * 0.06, speed: 0.5 + i * 0.1 })),
    [content, unit]
  );

  useFrame(({ clock, pointer }) => {
    const g = group.current;
    if (!g) return;
    const t = clock.elapsedTime;
    g.children.forEach((m, i) => {
      m.rotation.x = t * gems[i].speed;
      m.rotation.y = t * gems[i].speed * 0.8;
      m.position.y = gems[i].p[1] + Math.sin(t * 0.8 + i) * 0.15;
    });
    g.position.x = THREE.MathUtils.lerp(g.position.x, pointer.x * 0.4, 0.04);
  });

  return (
    <group ref={group}>
      {gems.map((g, i) => (
        <mesh key={i} material={material} position={g.p as [number, number, number]} scale={g.s}>
          <octahedronGeometry args={[1, 0]} />
        </mesh>
      ))}
    </group>
  );
};

const GoldDustScene: React.FC<{ active?: boolean; className?: string }> = ({ active = true, className }) => (
  <Canvas
    className={className}
    dpr={[1, 1.5]}
    camera={{ position: [0, 0, 6], fov: 30 }}
    gl={{ antialias: true, alpha: true }}
    frameloop={active ? "always" : "demand"}
  >
    <ambientLight intensity={0.4} />
    <directionalLight position={[2, 3, 4]} intensity={2} color="#FFE3B0" />
    <Environment resolution={64} frames={1}>
      <Lightformer form="rect" intensity={4} position={[0, 4, 2]} scale={[10, 2, 1]} />
      <Lightformer form="ring" color="#FFD9A0" intensity={3} position={[3, 0, 4]} scale={2} />
    </Environment>
    <Gems />
    <Sparkles count={120} scale={[16, 2.4, 3]} size={2.2} speed={0.4} opacity={0.8} color="#F0C878" />
  </Canvas>
);

export default GoldDustScene;
