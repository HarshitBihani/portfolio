import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import ThreeErrorBoundary from "./ErrorBoundary";

const VIOLET = new THREE.Color("#8b5cf6");
const CYAN = new THREE.Color("#22d3ee");

function Blob({ scrollRef }: { scrollRef: React.MutableRefObject<number> }) {
  const group = useRef<THREE.Group>(null);
  const mesh = useRef<THREE.Mesh>(null);
  const wire = useRef<THREE.Mesh>(null);
  const materialColor = useMemo(() => new THREE.Color("#8b5cf6"), []);
  const target = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const progress = scrollRef.current;

    // gentle mouse parallax
    target.current.x = state.pointer.x * 0.35;
    target.current.y = state.pointer.y * 0.25;

    if (group.current) {
      group.current.rotation.y += delta * 0.15;
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, target.current.y, 0.04);
      group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, target.current.x * 0.3, 0.04);

      // scroll-driven scale + fade as the hero leaves view
      const scale = THREE.MathUtils.lerp(1, 0.6, progress);
      group.current.scale.setScalar(scale);
      group.current.position.y = THREE.MathUtils.lerp(0, -1.1, progress);
    }

    if (wire.current) {
      wire.current.rotation.y -= delta * 0.06;
      wire.current.rotation.x += delta * 0.03;
    }

    // slow hue drift between violet and cyan
    const mix = (Math.sin(t * 0.25) + 1) / 2;
    materialColor.copy(VIOLET).lerp(CYAN, mix);
    if (mesh.current) {
      const mat = mesh.current.material as THREE.MeshPhysicalMaterial;
      mat.color.copy(materialColor);
      mat.opacity = THREE.MathUtils.lerp(1, 0, Math.min(1, progress * 1.4));
      mat.transparent = true;
    }
    if (wire.current) {
      const mat = wire.current.material as THREE.MeshBasicMaterial;
      mat.opacity = THREE.MathUtils.lerp(0.35, 0, Math.min(1, progress * 1.4));
    }
  });

  return (
    <group ref={group}>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.4, 12]} />
        <MeshDistortMaterial
          color="#8b5cf6"
          distort={0.42}
          speed={1.6}
          roughness={0.15}
          metalness={0.3}
          transparent
        />
      </mesh>
      <mesh ref={wire} scale={1.35}>
        <icosahedronGeometry args={[1.4, 1]} />
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

function Scene({ scrollRef }: { scrollRef: React.MutableRefObject<number> }) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[4, 3, 5]} intensity={40} color="#a78bfa" />
      <pointLight position={[-4, -2, -3]} intensity={25} color="#22d3ee" />
      <Blob scrollRef={scrollRef} />
      <Sparkles count={70} scale={6} size={2} speed={0.25} color="#22d3ee" opacity={0.6} />
    </>
  );
}

export default function HeroScene({ scrollRef }: { scrollRef: React.MutableRefObject<number> }) {
  return (
    <ThreeErrorBoundary>
      <Canvas
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
        camera={{ position: [0, 0, 5], fov: 42 }}
        className="!absolute inset-0"
        aria-hidden
      >
        <Scene scrollRef={scrollRef} />
      </Canvas>
    </ThreeErrorBoundary>
  );
}
