"use client";

import { useMemo, useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const BIO = "#4FE3C1";
const SIGNAL = "#8B7FFF";
const NODE_COUNT = 22;
const FIELD_RADIUS = 4.2;

function generateNodes() {
  const nodes: THREE.Vector3[] = [];
  for (let i = 0; i < NODE_COUNT; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = FIELD_RADIUS * (0.5 + Math.random() * 0.5);
    nodes.push(
      new THREE.Vector3(
        Math.cos(angle) * radius,
        Math.sin(angle) * radius * 0.5,
        (Math.random() - 0.5) * 1.5
      )
    );
  }
  return nodes;
}

function ConvergingLines({ nodes }: { nodes: THREE.Vector3[] }) {
  const geometry = useMemo(() => {
    const positions = new Float32Array(nodes.length * 6);
    nodes.forEach((n, i) => {
      positions[i * 6] = n.x;
      positions[i * 6 + 1] = n.y;
      positions[i * 6 + 2] = n.z;
      positions[i * 6 + 3] = 0;
      positions[i * 6 + 4] = 0;
      positions[i * 6 + 5] = 0;
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [nodes]);

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial color={BIO} transparent opacity={0.08} />
    </lineSegments>
  );
}

function Nodes({ nodes }: { nodes: THREE.Vector3[] }) {
  const geometry = useMemo(() => {
    const positions = new Float32Array(nodes.length * 3);
    nodes.forEach((n, i) => {
      positions[i * 3] = n.x;
      positions[i * 3 + 1] = n.y;
      positions[i * 3 + 2] = n.z;
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [nodes]);

  return (
    <points geometry={geometry}>
      <pointsMaterial color={BIO} size={0.05} transparent opacity={0.4} sizeAttenuation />
    </points>
  );
}

function ConvergingPulses({ nodes, reducedMotion }: { nodes: THREE.Vector3[]; reducedMotion: boolean }) {
  const activeNodes = useMemo(
    () => nodes.filter((_, i) => i % 3 === 0),
    [nodes]
  );

  const offsets = useMemo(
    () => activeNodes.map(() => Math.random()),
    [activeNodes]
  );

  const pulseRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.getElapsedTime();
    activeNodes.forEach((node, i) => {
      const mesh = pulseRefs.current[i];
      if (!mesh) return;
      const progress = (t * 0.22 + offsets[i]) % 1;
      mesh.position.lerpVectors(node, new THREE.Vector3(0, 0, 0), progress);
      const material = mesh.material as THREE.MeshBasicMaterial;
      material.opacity = Math.sin(progress * Math.PI) * 0.9;
    });
  });

  if (reducedMotion) return null;

  return (
    <>
      {activeNodes.map((_, i) => (
        <mesh
          key={i}
          ref={(el) => {
            pulseRefs.current[i] = el;
          }}
        >
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshBasicMaterial color={SIGNAL} transparent opacity={0.8} />
        </mesh>
      ))}
    </>
  );
}

function SignalModel({ reducedMotion }: { reducedMotion: boolean }) {
  const nodes = useMemo(() => generateNodes(), []);

  return (
    <group rotation={[0.1, 0, 0]}>
      <ConvergingLines nodes={nodes} />
      <Nodes nodes={nodes} />
      <ConvergingPulses nodes={nodes} reducedMotion={reducedMotion} />
    </group>
  );
}

export function SignalField() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(query.matches);
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 0, 7], fov: 50 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.5]}
    >
      <SignalModel reducedMotion={reducedMotion} />
    </Canvas>
  );
}