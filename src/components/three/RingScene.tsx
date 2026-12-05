import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, Sparkles } from "@react-three/drei";
import * as THREE from "three";

/**
 * A diamond solitaire floating over a marble pedestal, with a silk ribbon and gold dust.
 * Everything is generated in code (no model or HDR downloads). Lazy-loaded via SceneMount.
 */

export type RingVariant = "light" | "dark";

const PALETTE = {
  light: { marble: "#F5EEE6", vein: "rgba(176,150,120,0.55)", rim: "#D7AE68", ribbon: "#F3E3CF", ribbonMetal: 0.15, dust: "#E9C57E" },
  dark: { marble: "#231E1B", vein: "rgba(214,170,100,0.45)", rim: "#C99A4E", ribbon: "#C8913F", ribbonMetal: 0.85, dust: "#F2CF83" },
};

/** Round brilliant cut, faceted by keeping the lathe segment count low. */
const useBrilliant = () =>
  useMemo(() => {
    const profile = [
      new THREE.Vector2(0.0001, -0.62),
      new THREE.Vector2(0.5, -0.02),
      new THREE.Vector2(0.5, 0.03),
      new THREE.Vector2(0.31, 0.24),
      new THREE.Vector2(0.0001, 0.24),
    ];
    return new THREE.LatheGeometry(profile, 16);
  }, []);

/** Procedural marble: soft base with a few wandering veins. */
const useMarble = (base: string, vein: string) =>
  useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 256;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, c.width, c.height);
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let v = 0; v < 14; v++) {
      ctx.strokeStyle = vein;
      ctx.lineWidth = 0.6 + rnd() * 2.2;
      ctx.globalAlpha = 0.25 + rnd() * 0.6;
      ctx.beginPath();
      let x = rnd() * c.width;
      let y = rnd() * c.height;
      ctx.moveTo(x, y);
      for (let s = 0; s < 8; s++) {
        const nx = x + (rnd() - 0.3) * 220;
        const ny = y + (rnd() - 0.5) * 120;
        ctx.quadraticCurveTo(x + (rnd() - 0.5) * 140, y + (rnd() - 0.5) * 140, nx, ny);
        x = nx;
        y = ny;
      }
      ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.RepeatWrapping;
    return tex;
  }, [base, vein]);

/** Four-pointed star texture for the diamond's glints. */
const useStarTexture = () =>
  useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 128;
    const ctx = c.getContext("2d")!;
    const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.15, "rgba(255,244,220,0.8)");
    g.addColorStop(1, "rgba(255,240,210,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(64, 64, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.9)";
    for (const [w, len] of [[3, 62], [1.5, 40]] as const) {
      ctx.lineWidth = w;
      ctx.beginPath();
      ctx.moveTo(64 - len, 64);
      ctx.lineTo(64 + len, 64);
      ctx.moveTo(64, 64 - len);
      ctx.lineTo(64, 64 + len);
      ctx.stroke();
    }
    return new THREE.CanvasTexture(c);
  }, []);

const diamondMaterial = () =>
  new THREE.MeshPhysicalMaterial({
    color: "#ffffff",
    metalness: 0,
    roughness: 0,
    transmission: 1,
    thickness: 0.8,
    ior: 2.42,
    dispersion: 2.5,
    iridescence: 0.2,
    iridescenceIOR: 1.8,
    clearcoat: 1,
    envMapIntensity: 3.2,
    specularIntensity: 1,
    flatShading: true,
  });

const goldMaterial = (color = "#E8BC6E") =>
  new THREE.MeshPhysicalMaterial({ color, metalness: 1, roughness: 0.14, clearcoat: 0.6, envMapIntensity: 1.6 });

const Glint: React.FC<{ texture: THREE.Texture; position: [number, number, number]; phase: number; size?: number }> = ({
  texture,
  position,
  phase,
  size = 0.55,
}) => {
  const ref = useRef<THREE.Sprite>(null);
  useFrame(({ clock }) => {
    const s = Math.max(0, Math.sin(clock.elapsedTime * 1.6 + phase)) ** 6;
    ref.current?.scale.setScalar(size * s + 0.001);
    if (ref.current) ref.current.material.rotation = clock.elapsedTime * 0.4 + phase;
  });
  return (
    <sprite ref={ref} position={position}>
      <spriteMaterial map={texture} transparent depthWrite={false} blending={THREE.AdditiveBlending} />
    </sprite>
  );
};

const Ring: React.FC = () => {
  const group = useRef<THREE.Group>(null);
  const brilliant = useBrilliant();
  const star = useStarTexture();
  const gold = useMemo(() => goldMaterial(), []);
  const stone = useMemo(() => diamondMaterial(), []);
  const pave = useMemo(() => Array.from({ length: 10 }, (_, i) => Math.PI / 2 + (i < 5 ? 1 : -1) * (0.28 + (i % 5) * 0.16)), []);

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    // Slow turntable plus a lean towards the pointer.
    g.rotation.y += dt * 0.35;
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -state.pointer.y * 0.25, 0.05);
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, -state.pointer.x * 0.15, 0.05);
  });

  return (
    <group ref={group}>
      {/* Band */}
      <mesh material={gold}>
        <torusGeometry args={[0.78, 0.07, 48, 160]} />
      </mesh>
      {/* Pavé stones along the shoulders */}
      {pave.map((a, i) => (
        <mesh key={i} geometry={brilliant} material={stone} position={[Math.cos(a) * 0.78, Math.sin(a) * 0.78, 0.06]} rotation={[Math.PI / 2, 0, 0]} scale={0.09} />
      ))}
      {/* Head: basket, prongs and centre stone */}
      <group position={[0, 1.13, 0]}>
        <mesh material={gold} position={[0, -0.18, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.26, 0.03, 16, 64]} />
        </mesh>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i / 6) * Math.PI * 2;
          return (
            <mesh key={i} material={gold} position={[Math.cos(a) * 0.36, -0.06, Math.sin(a) * 0.36]} rotation={[Math.sin(a) * -0.35, 0, Math.cos(a) * 0.35]}>
              <cylinderGeometry args={[0.022, 0.03, 0.42, 10]} />
            </mesh>
          );
        })}
        <mesh geometry={brilliant} material={stone} scale={0.78} position={[0, 0.03, 0]} />
        <Glint texture={star} position={[0.12, 0.2, 0.3]} phase={0} />
        <Glint texture={star} position={[-0.22, 0.08, 0.28]} phase={2.1} size={0.4} />
        <Glint texture={star} position={[0.25, -0.05, 0.25]} phase={4.2} size={0.35} />
      </group>
      <pointLight position={[0, 1.4, 0.8]} intensity={2.5} color="#FFE7BF" distance={3} />
    </group>
  );
};

const Pedestal: React.FC<{ variant: RingVariant }> = ({ variant }) => {
  const p = PALETTE[variant];
  const marble = useMarble(p.marble, p.vein);
  const marbleMat = useMemo(
    () => new THREE.MeshPhysicalMaterial({ map: marble, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 0.9 }),
    [marble]
  );
  const rim = useMemo(() => goldMaterial(p.rim), [p.rim]);
  return (
    <group position={[0, -1.55, 0]}>
      <mesh material={marbleMat} receiveShadow>
        <cylinderGeometry args={[1.55, 1.6, 0.42, 96]} />
      </mesh>
      <mesh material={rim} position={[0, 0.21, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.555, 0.018, 12, 160]} />
      </mesh>
      <mesh material={marbleMat} position={[0, -0.33, 0]}>
        <cylinderGeometry args={[1.8, 1.85, 0.24, 96]} />
      </mesh>
      <mesh material={rim} position={[0, -0.21, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.805, 0.014, 12, 160]} />
      </mesh>
    </group>
  );
};

/** A long satin ribbon that ripples and twists through the scene. */
const Ribbon: React.FC<{ variant: RingVariant }> = ({ variant }) => {
  const p = PALETTE[variant];
  const mesh = useRef<THREE.Mesh>(null);
  const geometry = useMemo(() => new THREE.PlaneGeometry(22, 0.7, 360, 10), []);
  const base = useMemo(() => Float32Array.from(geometry.attributes.position.array), [geometry]);
  const material = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: p.ribbon,
        metalness: p.ribbonMetal,
        roughness: 0.32,
        sheen: 1,
        sheenColor: new THREE.Color("#FFE9C4"),
        sheenRoughness: 0.4,
        clearcoat: 0.5,
        side: THREE.DoubleSide,
        envMapIntensity: 1.3,
      }),
    [p.ribbon, p.ribbonMetal]
  );

  useFrame(({ clock }) => {
    const t = clock.elapsedTime * 0.45;
    const pos = geometry.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const x = base[i * 3];
      const w = base[i * 3 + 1];
      const twist = x * 0.6 + t * 1.3;
      const cy = Math.sin(x * 0.5 + t * 1.2) * 0.7 + x * 0.18;
      const cz = Math.cos(x * 0.38 + t) * 1.1;
      pos.setXYZ(i, x, cy + w * Math.cos(twist), cz + w * Math.sin(twist));
    }
    pos.needsUpdate = true;
    geometry.computeVertexNormals();
  });

  return <mesh ref={mesh} geometry={geometry} material={material} position={[0, -0.4, -1.8]} rotation={[0.15, 0.3, -0.12]} />;
};

const Lights: React.FC = () => (
  <>
    <ambientLight intensity={0.35} />
    <directionalLight position={[3, 5, 4]} intensity={1.6} color="#FFF1DC" />
    <directionalLight position={[-4, 2, -3]} intensity={0.8} color="#FFD6A8" />
    <Environment resolution={256} frames={1}>
      <Lightformer form="rect" intensity={5} position={[0, 5, -2]} scale={[10, 2, 1]} />
      <Lightformer form="rect" intensity={2.5} position={[-5, 1, -1]} rotation-y={Math.PI / 2} scale={[20, 0.6, 1]} />
      <Lightformer form="rect" intensity={2.5} position={[5, 1, -1]} rotation-y={-Math.PI / 2} scale={[20, 0.6, 1]} />
      <Lightformer form="ring" color="#FFD9A0" intensity={4} position={[2, 2, 5]} scale={2.5} />
      <Lightformer form="rect" color="#FFB9A8" intensity={1.5} position={[-3, -2, 4]} scale={[4, 4, 1]} />
    </Environment>
  </>
);

const RingScene: React.FC<{ variant?: RingVariant; active?: boolean; className?: string }> = ({
  variant = "light",
  active = true,
  className,
}) => (
  <Canvas
    className={className}
    dpr={[1, 1.75]}
    camera={{ position: [0, 0.4, 7.4], fov: 36 }}
    onCreated={({ camera }) => camera.lookAt(0, -0.3, 0)}
    gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    frameloop={active ? "always" : "demand"}
  >
    <Lights />
    <Float speed={1.6} rotationIntensity={0.15} floatIntensity={0.6} floatingRange={[-0.06, 0.08]}>
      <Ring />
    </Float>
    <Pedestal variant={variant} />
    <Ribbon variant={variant} />
    <Sparkles count={variant === "dark" ? 90 : 55} scale={[7, 4.5, 4]} size={variant === "dark" ? 3.2 : 2.4} speed={0.35} opacity={0.9} color={PALETTE[variant].dust} />
  </Canvas>
);

export default RingScene;
