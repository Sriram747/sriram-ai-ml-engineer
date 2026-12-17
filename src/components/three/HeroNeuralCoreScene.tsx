import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line, Sphere } from '@react-three/drei';
import * as THREE from 'three';

function NeuralCoreMesh() {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  const { nodes, edges } = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    const count = 18;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      pts.push(
        new THREE.Vector3(
          Math.cos(theta) * radius * 1.85,
          y * 1.55,
          Math.sin(theta) * radius * 1.85
        )
      );
    }

    const pairs: [THREE.Vector3, THREE.Vector3][] = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < 1.75) {
          pairs.push([pts[i], pts[j]]);
        }
      }
    }
    return { nodes: pts, edges: pairs };
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      const targetX = state.pointer.y * 0.25;
      const targetY = state.pointer.x * 0.35 + state.clock.elapsedTime * 0.14;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetX,
        0.06
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetY,
        0.06
      );
    }
    if (coreRef.current) {
      coreRef.current.rotation.y -= delta * 0.35;
      coreRef.current.rotation.z += delta * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.72, 1]} />
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#1d4ed8"
          emissiveIntensity={0.45}
          wireframe
        />
      </mesh>

      <mesh>
        <icosahedronGeometry args={[0.45, 0]} />
        <meshStandardMaterial
          color="#3b82f6"
          emissive="#8b5cf6"
          emissiveIntensity={0.4}
          roughness={0.35}
          metalness={0.6}
        />
      </mesh>

      {edges.map(([a, b], idx) => (
        <Line
          key={idx}
          points={[a, b]}
          color={idx % 3 === 0 ? '#22d3ee' : '#3b82f6'}
          lineWidth={0.8}
          transparent
          opacity={0.45}
        />
      ))}

      {nodes.map((pos, idx) => (
        <Sphere key={idx} args={[0.055, 12, 12]} position={pos}>
          <meshStandardMaterial
            color={idx % 4 === 0 ? '#a78bfa' : '#38bdf8'}
            emissive={idx % 4 === 0 ? '#7c3aed' : '#0284c7'}
            emissiveIntensity={0.55}
          />
        </Sphere>
      ))}
    </group>
  );
}

export default function HeroNeuralCoreScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 5, 4]} intensity={1.1} color="#e0f2fe" />
      <pointLight position={[-4, -3, 3]} intensity={0.7} color="#8b5cf6" />
      <NeuralCoreMesh />
    </Canvas>
  );
}
