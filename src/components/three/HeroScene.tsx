import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";
import ThreeErrorBoundary from "./ErrorBoundary";

const ACCENT = "#3ea6ff";

function Blob({ scrollRef }: { scrollRef: React.MutableRefObject<number> }) {
  const group = useRef<THREE.Group>(null);
  const mesh = useRef<THREE.Mesh>(null);
  const target = useRef({ x: 0, y: 0 });

  useFrame((state, delta) => {
    const progress = scrollRef.current;

    target.current.x = state.pointer.x * 0.3;
    target.current.y = state.pointer.y * 0.2;

    if (group.current) {
      group.current.rotation.y += delta * 0.12;
      group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, target.current.y, 0.04);
      group.current.rotation.z = THREE.MathUtils.lerp(group.current.rotation.z, target.current.x * 0.25, 0.04);

      const scale = THREE.MathUtils.lerp(1, 0.65, progress);
      group.current.scale.setScalar(scale);
      group.current.position.y = THREE.MathUtils.lerp(0, -1, progress);
    }

    if (mesh.current) {
      const mat = mesh.current.material as THREE.MeshPhysicalMaterial;
      mat.opacity = THREE.MathUtils.lerp(0.9, 0, Math.min(1, progress * 1.4));
      mat.transparent = true;
    }
  });

  return (
    <group ref={group}>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.35, 16]} />
        <MeshDistortMaterial
          color={ACCENT}
          distort={0.28}
          speed={1.1}
          roughness={0.05}
          metalness={0.1}
          transmission={0.55}
          thickness={1.2}
          transparent
        />
      </mesh>
    </group>
  );
}

function Scene({ scrollRef }: { scrollRef: React.MutableRefObject<number> }) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[4, 3, 5]} intensity={45} color="#ffffff" />
      <pointLight position={[-4, -2, -3]} intensity={30} color={ACCENT} />
      <Blob scrollRef={scrollRef} />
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
