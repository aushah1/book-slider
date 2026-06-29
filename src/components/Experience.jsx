// import { Environment, Float, OrbitControls } from "@react-three/drei";
// import Book from "./Book";
// export const Experience = () => {
//   return (
//     <>
//       <Float
//         rotation-x={-Math.PI / 4}
//         floatIntensity={1}
//         speed={2}
//         rotationIntensity={2}>
//         <Book />
//       </Float>
//       <OrbitControls />
//       <Environment preset="studio"></Environment>
//       <directionalLight
//         position={[2, 5, 2]}
//         intensity={2.5}
//         castShadow
//         shadow-mapSize-width={2048}
//         shadow-mapSize-height={2048}
//         shadow-bias={-0.0001}
//       />
//       <mesh position-y={-1.5} rotation-x={-Math.PI / 2} receiveShadow>
//         <planeGeometry args={[100, 100]} />
//         <shadowMaterial transparent opacity={0.2} />
//       </mesh>
//     </>
//   );
// };

import { Float, OrbitControls, useGLTF } from "@react-three/drei";
import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { easing } from "maath";
import * as THREE from "three";
import { useAtom } from "jotai";
import { pageAtom, pages } from "./UI";
import Book from "./Book";

const TableModel = () => {
  const { scene } = useGLTF("/models/table.glb");
  return (
    <primitive
      object={scene}
      position={[0.2, -3.3, 0]}
      scale={0.3}
      receiveShadow
      castShadow
    />
  );
};
useGLTF.preload("/models/table.glb");

// ── Hero spotlight with properly managed target ────────────────────────────────
const HeroSpotlight = ({ active }) => {
  const spotRef = useRef();
  const targetRef = useRef();

  useEffect(() => {
    // Assign the target object (which IS in the scene) to the spotlight
    if (spotRef.current && targetRef.current) {
      spotRef.current.target = targetRef.current;
    }
  }, []);
  useFrame((_, delta) => {
    if (!spotRef.current) return;

    spotRef.current.angle = THREE.MathUtils.lerp(
      spotRef.current.angle,
      active ? 0.4 : 0.15,
      delta * 2,
    );

    spotRef.current.intensity = THREE.MathUtils.lerp(
      spotRef.current.intensity,
      active ? 20 : 50,
      delta * 2,
    );
  });

  return (
    <>
      {/* The spotlight */}
      <spotLight
        ref={spotRef}
        position={[0, 8, 2]}
        angle={0.15}
        penumbra={0.5}
        intensity={80}
        color="#fff8ee"
        castShadow
        decay={0}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-bias={-0.0003}
      />
      {/* Target object — must be IN the scene for spotlight to aim correctly */}
      <object3D ref={targetRef} position={[0.5, -1.5, 0]} />
    </>
  );
};

// ── Ambient — starts at 0, lerps up when open ─────────────────────────────────
const AnimatedAmbient = ({ active }) => {
  const ref = useRef();
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.intensity = THREE.MathUtils.lerp(
      ref.current.intensity,
      active ? 0.28 : 0,
      delta * 0.7,
    );
  });
  return <ambientLight ref={ref} intensity={0} color="#c8a06a" />;
};

// ── Warm back-wall bloom — lerps in when open ─────────────────────────────────
const BackBloom = ({ active }) => {
  const ref = useRef();
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.intensity = THREE.MathUtils.lerp(
      ref.current.intensity,
      active ? 4.5 : 0,
      delta * 0.65,
    );
  });
  return (
    <pointLight
      ref={ref}
      position={[0, 3.5, -9]}
      intensity={0}
      color="#b87c28"
      distance={28}
      decay={0}
    />
  );
};

// ── Warm left rim — lerps in when open ────────────────────────────────────────
const RimLeft = ({ active }) => {
  const ref = useRef();
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.intensity = THREE.MathUtils.lerp(
      ref.current.intensity,
      active ? 1.4 : 0,
      delta * 0.7,
    );
  });
  return (
    <pointLight
      ref={ref}
      position={[-3.5, 2.5, 2]}
      intensity={0}
      color="#c89040"
      distance={12}
      decay={0}
    />
  );
};

// ── Warm right rim — lerps in when open ───────────────────────────────────────
const RimRight = ({ active }) => {
  const ref = useRef();
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.intensity = THREE.MathUtils.lerp(
      ref.current.intensity,
      active ? 0.8 : 0,
      delta * 0.7,
    );
  });
  return (
    <pointLight
      ref={ref}
      position={[3.5, 1.5, 2]}
      intensity={0}
      color="#a06820"
      distance={10}
      decay={0}
    />
  );
};

// ── Dust particles — invisible at rest, drift in when floating ────────────────
const Particles = ({ active }) => {
  const ref = useRef();
  const count = 220;

  const softCircle = useMemo(() => {
    const size = 64;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    const g = ctx.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2,
    );
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.35, "rgba(255,255,255,0.85)");
    g.addColorStop(0.75, "rgba(255,255,255,0.15)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    return tex;
  }, []);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 22;
      arr[i * 3 + 1] = Math.random() * 10 - 0.5;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 13 - 2;
    }
    return arr;
  }, []);

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.006;
    ref.current.material.opacity = THREE.MathUtils.lerp(
      ref.current.material.opacity,
      active ? 0.55 : 0,
      delta * 0.9,
    );
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        map={softCircle}
        alphaMap={softCircle}
        transparent
        alphaTest={0.04}
        depthWrite={false}
        size={0.16}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
        color="#d4b07a"
        opacity={0}
      />
    </points>
  );
};

// ── Main scene ─────────────────────────────────────────────────────────────────
export const Experience = () => {
  const [page] = useAtom(pageAtom);
  const bookGroupRef = useRef();

  const isFloating = page > 0;
  const targetY = isFloating ? 0 : -0.52;
  const targetRotX = isFloating ? -Math.PI / 4 : -0.07;

  useFrame((_, delta) => {
    if (!bookGroupRef.current) return;
    easing.damp(bookGroupRef.current.position, "y", targetY, 0.65, delta);
    easing.dampAngle(
      bookGroupRef.current.rotation,
      "x",
      targetRotX,
      0.65,
      delta,
    );
  });

  return (
    <>
      <color attach="background" args={["#000000"]} />

      {/* ── ALWAYS-ON LIGHTS ─────────────────────────────────────────────── */}
      <HeroSpotlight active={isFloating} />

      {/* Tiny always-on ambient — just enough to see the book exists */}
      <ambientLight intensity={0.04} color="#ffffff" />

      {/* ── OPEN-STATE LIGHTS (all lerp from 0) ──────────────────────────── */}
      <AnimatedAmbient active={isFloating} />
      <BackBloom active={isFloating} />
      <RimLeft active={isFloating} />
      <RimRight active={isFloating} />

      {/* ── SCENE OBJECTS ────────────────────────────────────────────────── */}
      <TableModel />
      <Particles active={isFloating} />

      {/* Shadow catcher */}
      <mesh position={[0, -1.545, 0]} rotation-x={-Math.PI / 2} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <shadowMaterial transparent opacity={0.4} />
      </mesh>

      {/* Book */}
      <group ref={bookGroupRef} position={[0, -0.52, 0]} rotation-x={-0.07}>
        {isFloating ? (
          <Float floatIntensity={1} speed={2} rotationIntensity={2}>
            <Book />
          </Float>
        ) : (
          <Book />
        )}
      </group>

      <OrbitControls
        enablePan={false}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 1.85}
        minDistance={2}
        maxDistance={10}
      />
    </>
  );
};
