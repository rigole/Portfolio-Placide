"use client";

import { useMemo, useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

const BIO = "#4FE3C1";
const SIGNAL = "#8B7FFF";

const LAYER_SIZES = [4, 6, 6, 3];
const LAYER_SPACING = 1.5;
const NODE_SPACING = 0.55;

type Node = {
  position: THREE.Vector3;
  layer: number;
};

type Connection = {
  from: THREE.Vector3;
  to: THREE.Vector3;
};

function buildNetwork() {
  const nodes: Node[][] = [];

  LAYER_SIZES.forEach((count, layerIndex) => {
    const layerNodes: Node[] = [];
    const x = (layerIndex - (LAYER_SIZES.length - 1) / 2) * LAYER_SPACING;

    for (let i = 0; i < count; i++) {
      const y = (i - (count - 1) / 2) * NODE_SPACING;
      layerNodes.push({
        position: new THREE.Vector3(x, y, 0),
        layer: layerIndex,
      });
    }
    nodes.push(layerNodes);
  });

  const connections: Connection[] = [];
  for (let l = 0; l < nodes.length - 1; l++) {
    nodes[l].forEach((a) => {
      nodes[l + 1].forEach((b) => {
        connections.push({ from: a.position, to: b.position });
      });
    });
  }

  return { nodes: nodes.flat(), connections };
}

function NetworkLines({ connections }: { connections: Connection[] }) {
  const geometry = useMemo(() => {
    const positions = new Float32Array(connections.length * 6);
    connections.forEach((c, i) => {
      positions[i * 6] = c.from.x;
      positions[i * 6 + 1] = c.from.y;
      positions[i * 6 + 2] = c.from.z;
      positions[i * 6 + 3] = c.to.x;
      positions[i * 6 + 4] = c.to.y;
      positions[i * 6 + 5] = c.to.z;
    });
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [connections]);

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial color="#3A4550" transparent opacity={0.5} />
    </lineSegments>
  );
}

function Nodes({ nodes }: { nodes: Node[] }) {
  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    meshRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const pulse = Math.sin(t * 1.5 + i * 0.4) * 0.5 + 0.5;
      const material = mesh.material as THREE.MeshStandardMaterial;
      material.emissiveIntensity = 0.3 + pulse * 0.5;
    });
  });

  return (
    <>
      {nodes.map((node, i) => (
        <mesh
          key={i}
          position={node.position}
          ref={(el) => {
            meshRefs.current[i] = el;
          }}
        >
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshStandardMaterial
            color={node.layer % 2 === 0 ? BIO : SIGNAL}
            emissive={node.layer % 2 === 0 ? BIO : SIGNAL}
            emissiveIntensity={0.4}
            roughness={0.4}
            metalness={0.1}
          />
        </mesh>
      ))}
    </>
  );
}

function Pulses({ connections }: { connections: Connection[] }) {
  const activeConnections = useMemo(() => {
    const shuffled = [...connections].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(14, connections.length));
  }, [connections]);

  const pulseRefs = useRef<(THREE.Mesh | null)[]>([]);
  const offsets = useMemo(
    () => activeConnections.map(() => Math.random()),
    [activeConnections]
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    activeConnections.forEach((conn, i) => {
      const mesh = pulseRefs.current[i];
      if (!mesh) return;
      const progress = (t * 0.35 + offsets[i]) % 1;
      mesh.position.lerpVectors(conn.from, conn.to, progress);
      const material = mesh.material as THREE.MeshBasicMaterial;
      material.opacity = Math.sin(progress * Math.PI);
    });
  });

  return (
    <>
      {activeConnections.map((_, i) => (
        <mesh
          key={i}
          ref={(el) => {
            pulseRefs.current[i] = el;
          }}
        >
          <sphereGeometry args={[0.035, 8, 8]} />
          <meshBasicMaterial color={BIO} transparent opacity={0.8} />
        </mesh>
      ))}
    </>
  );
}

function NetworkModel({ reducedMotion }: { reducedMotion: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const { nodes, connections } = useMemo(() => buildNetwork(), []);

  useFrame((_, delta) => {
    if (reducedMotion || !groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.12;
  });

  return (
    <group ref={groupRef} rotation={[0.15, -0.3, 0]}>
      <NetworkLines connections={connections} />
      <Nodes nodes={nodes} />
      {!reducedMotion && <Pulses connections={connections} />}
    </group>
  );
}

export function NeuralNetwork() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync read of browser preference on mount
    setReducedMotion(query.matches);
    const listener = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    query.addEventListener("change", listener);
    return () => query.removeEventListener("change", listener);
  }, []);

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.8]}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 3, 4]} intensity={1.1} color="#EAF2F0" />
      <pointLight position={[-3, -2, -3]} intensity={0.6} color="#8B7FFF" />
      <NetworkModel reducedMotion={reducedMotion} />
    </Canvas>
  );
}