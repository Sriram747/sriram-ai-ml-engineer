import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Box, Cylinder, Sphere } from '@react-three/drei';
import * as THREE from 'three';

type SpeedBand = {
  label: 'Normal' | 'Warning' | 'High Warning' | 'Critical';
  speed: number;
  color: string;
};

const SPEED_BANDS: SpeedBand[] = [
  { label: 'Normal', speed: 1.5, color: '#10b981' },
  { label: 'Warning', speed: 3.4, color: '#f59e0b' },
  { label: 'High Warning', speed: 5.8, color: '#f97316' },
  { label: 'Critical', speed: 8.8, color: '#ef4444' },
];

function MotorRig({ band }: { band: SpeedBand }) {
  const rotorRef = useRef<THREE.Group>(null);
  const sensorRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (rotorRef.current) {
      rotorRef.current.rotation.x += delta * band.speed;
    }
    if (sensorRef.current) {
      const pulse = 1 + Math.sin(state.clock.elapsedTime * 4) * 0.12;
      sensorRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group rotation={[0.25, -0.45, 0]}>
      <Box args={[2.6, 0.22, 1.5]} position={[0, -0.78, 0]}>
        <meshStandardMaterial color="#0f172a" metalness={0.5} roughness={0.5} />
      </Box>

      <Cylinder args={[0.58, 0.58, 1.3, 24]} rotation={[0, 0, Math.PI / 2]} position={[-0.25, -0.08, 0]}>
        <meshStandardMaterial color="#1e293b" metalness={0.65} roughness={0.35} />
      </Cylinder>

      <group ref={rotorRef} position={[0.7, -0.08, 0]}>
        <Cylinder args={[0.12, 0.12, 0.9, 16]} rotation={[0, 0, Math.PI / 2]}>
          <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.2} />
        </Cylinder>
        <Box args={[0.14, 0.95, 0.22]} position={[0.28, 0, 0]}>
          <meshStandardMaterial color="#38bdf8" metalness={0.5} roughness={0.3} />
        </Box>
        <Box args={[0.14, 0.22, 0.95]} position={[0.28, 0, 0]}>
          <meshStandardMaterial color="#3b82f6" metalness={0.5} roughness={0.3} />
        </Box>
      </group>

      <Box args={[0.36, 0.1, 0.36]} position={[-0.25, 0.56, 0]}>
        <meshStandardMaterial color="#1d4ed8" metalness={0.4} roughness={0.4} />
      </Box>
      <Sphere ref={sensorRef} args={[0.08, 16, 16]} position={[-0.25, 0.68, 0]}>
        <meshStandardMaterial
          color="#22d3ee"
          emissive="#22d3ee"
          emissiveIntensity={0.8}
        />
      </Sphere>

      {SPEED_BANDS.map((item, idx) => {
        const active = item.label === band.label;
        return (
          <Sphere
            key={item.label}
            args={[0.11, 16, 16]}
            position={[-0.9 + idx * 0.6, -0.58, 0.58]}
          >
            <meshStandardMaterial
              color={item.color}
              emissive={item.color}
              emissiveIntensity={active ? 1.2 : 0.1}
            />
          </Sphere>
        );
      })}
    </group>
  );
}

export default function EdgeMaintenanceScene() {
  const [bandIdx, setBandIdx] = useState(0);
  const currentBand = SPEED_BANDS[bandIdx];

  return (
    <div className="relative h-full w-full">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.4, 4.1], fov: 42 }}>
        <ambientLight intensity={0.75} />
        <directionalLight position={[4, 5, 4]} intensity={1.1} color="#e0f2fe" />
        <pointLight position={[-3, 2, 2]} intensity={0.5} color="#22d3ee" />
        <MotorRig band={currentBand} />
      </Canvas>

      <div className="absolute inset-x-3 bottom-3 z-10 flex flex-col gap-2 rounded-xl border border-slate-700/70 bg-slate-950/85 p-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <span className="font-mono text-slate-300">
            Potentiometer Speed Threshold Band:
          </span>
          <span className="font-semibold" style={{ color: currentBand.color }}>
            {currentBand.label}
          </span>
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {SPEED_BANDS.map((band, idx) => (
            <button
              key={band.label}
              type="button"
              onClick={() => setBandIdx(idx)}
              className={`rounded-md border px-2 py-1 text-[10px] font-medium transition ${
                bandIdx === idx
                  ? 'border-cyan-400/60 bg-cyan-500/15 text-white'
                  : 'border-slate-700/80 text-slate-300 hover:bg-white/5'
              }`}
            >
              {band.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
