import { useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, Line, RoundedBox, Sphere } from '@react-three/drei';
import * as THREE from 'three';

const LANGUAGES = [
  { label: 'Tamil', sample: 'கணக்கு இருப்பு?', pos: [-2.0, 0.95, 0.2] as [number, number, number], color: '#22d3ee' },
  { label: 'Hindi', sample: 'लोन ब्याज दर?', pos: [2.0, 0.95, 0.2] as [number, number, number], color: '#3b82f6' },
  { label: 'English', sample: 'Card limit check', pos: [-1.95, -0.85, 0.2] as [number, number, number], color: '#a78bfa' },
  { label: 'Code-mixed', sample: 'EMI status enna?', pos: [1.95, -0.85, 0.2] as [number, number, number], color: '#38bdf8' },
];

const FLOW_STEPS = [
  'Query',
  'Intent classification',
  'Language processing',
  'Response',
];

function FinAssistNodes({ activeStep }: { activeStep: number }) {
  const pulseRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Group>(null);

  const stagePoints = useMemo(
    () => [
      new THREE.Vector3(-1.35, 0, 0),
      new THREE.Vector3(-0.45, 0, 0),
      new THREE.Vector3(0.45, 0, 0),
      new THREE.Vector3(1.35, 0, 0),
    ],
    []
  );

  useFrame((state) => {
    if (coreRef.current) {
      coreRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.14;
    }
    if (pulseRef.current) {
      const targetX = stagePoints[activeStep].x;
      pulseRef.current.position.x = THREE.MathUtils.lerp(
        pulseRef.current.position.x,
        targetX,
        0.12
      );
    }
  });

  return (
    <group ref={coreRef}>
      <RoundedBox args={[3.4, 1.15, 0.24]} radius={0.12} smoothness={4}>
        <meshStandardMaterial
          color="#0f172a"
          metalness={0.35}
          roughness={0.45}
          transparent
          opacity={0.9}
        />
      </RoundedBox>

      <Line
        points={[stagePoints[0], stagePoints[3]]}
        color="#38bdf8"
        lineWidth={1.4}
        transparent
        opacity={0.6}
      />

      {stagePoints.map((pt, idx) => (
        <Sphere key={idx} args={[0.11, 16, 16]} position={[pt.x, pt.y, 0.18]}>
          <meshStandardMaterial
            color={idx === activeStep ? '#22d3ee' : '#334155'}
            emissive={idx === activeStep ? '#06b6d4' : '#0f172a'}
            emissiveIntensity={idx === activeStep ? 0.9 : 0.2}
          />
        </Sphere>
      ))}

      <Sphere ref={pulseRef} args={[0.15, 16, 16]} position={[-1.35, 0, 0.24]}>
        <meshStandardMaterial
          color="#a78bfa"
          emissive="#8b5cf6"
          emissiveIntensity={0.8}
          transparent
          opacity={0.8}
        />
      </Sphere>

      {LANGUAGES.map((lang) => (
        <group key={lang.label} position={lang.pos}>
          <Line
            points={[
              [0, 0, 0],
              [-lang.pos[0] * 0.55, -lang.pos[1] * 0.55, 0],
            ]}
            color={lang.color}
            lineWidth={0.9}
            transparent
            opacity={0.4}
          />
          <Sphere args={[0.13, 14, 14]}>
            <meshStandardMaterial
              color={lang.color}
              emissive={lang.color}
              emissiveIntensity={0.45}
            />
          </Sphere>
          <Html center distanceFactor={6}>
            <div className="pointer-events-none whitespace-nowrap rounded-lg border border-slate-700/80 bg-slate-950/90 px-2 py-1 text-[10px] text-slate-200 shadow">
              <span className="font-semibold text-cyan-300">{lang.label}: </span>
              <span>{lang.sample}</span>
            </div>
          </Html>
        </group>
      ))}
    </group>
  );
}

export default function FinAssistScene() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="relative h-full w-full">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 4.7], fov: 45 }}>
        <ambientLight intensity={0.75} />
        <directionalLight position={[3, 4, 4]} intensity={1.1} color="#e0f2fe" />
        <pointLight position={[-3, -2, 3]} intensity={0.6} color="#8b5cf6" />
        <FinAssistNodes activeStep={activeStep} />
      </Canvas>

      <div className="absolute inset-x-3 bottom-3 z-10 flex flex-wrap items-center justify-center gap-1.5 rounded-xl border border-slate-700/70 bg-slate-950/85 p-2">
        {FLOW_STEPS.map((step, idx) => (
          <button
            key={step}
            type="button"
            onClick={() => setActiveStep(idx)}
            className={`rounded-md px-2 py-1 text-[11px] font-medium transition ${
              activeStep === idx
                ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/50'
                : 'text-slate-300 hover:bg-white/5'
            }`}
          >
            {idx + 1}. {step}
          </button>
        ))}
      </div>
    </div>
  );
}
