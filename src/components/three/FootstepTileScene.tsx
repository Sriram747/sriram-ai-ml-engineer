import { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Box, Cylinder, Html, Line, RoundedBox, Sphere } from '@react-three/drei';
import * as THREE from 'three';

type DeviceTarget = 'mobile' | 'led';

function PiezoChargingSystem({
  pressPulse,
  device,
  onPress,
  onChargeDelivered,
}: {
  pressPulse: number;
  device: DeviceTarget;
  onPress: () => void;
  onChargeDelivered: () => void;
}) {
  const tileRef = useRef<THREE.Mesh>(null);
  const pulseToBatteryRef = useRef<THREE.Mesh>(null);
  const pulseToDeviceRef = useRef<THREE.Mesh>(null);
  const phoneScreenRef = useRef<THREE.MeshStandardMaterial>(null);
  const batteryBarRef = useRef<THREE.MeshStandardMaterial>(null);

  const progressRef = useRef(1);
  const lastPulseRef = useRef(0);
  const deliveredRef = useRef(true);
  const chargeGlowRef = useRef(0);

  useFrame((_, delta) => {
    if (pressPulse !== lastPulseRef.current) {
      lastPulseRef.current = pressPulse;
      progressRef.current = 0;
      deliveredRef.current = false;
    }

    if (progressRef.current < 1) {
      progressRef.current = Math.min(1, progressRef.current + delta * 0.72);
    }

    const p = progressRef.current;

    if (tileRef.current) {
      const depression = p < 0.22 ? Math.sin((p / 0.22) * Math.PI) * 0.16 : 0;
      tileRef.current.position.y = 0.24 - depression;
    }

    // Stage 1 (0 -> 0.5): Piezo tile -> LiFePO4 Storage & Power Management
    if (pulseToBatteryRef.current) {
      const show = p < 0.5;
      pulseToBatteryRef.current.visible = show;
      if (show) {
        const t = p / 0.5;
        pulseToBatteryRef.current.position.x = THREE.MathUtils.lerp(-1.55, 0.0, t);
      }
    }

    // Stage 2 (0.48 -> 0.98): LiFePO4 Storage -> Mobile / Electrical Device
    if (pulseToDeviceRef.current) {
      const show = p >= 0.48 && p < 0.98;
      pulseToDeviceRef.current.visible = show;
      if (show) {
        const t = (p - 0.48) / 0.5;
        pulseToDeviceRef.current.position.x = THREE.MathUtils.lerp(0.0, 1.55, t);
      }
    }

    if (p >= 0.95 && !deliveredRef.current) {
      deliveredRef.current = true;
      chargeGlowRef.current = 1;
      onChargeDelivered();
    }

    if (chargeGlowRef.current > 0) {
      chargeGlowRef.current = Math.max(0, chargeGlowRef.current - delta * 0.35);
    }

    if (batteryBarRef.current) {
      batteryBarRef.current.emissiveIntensity =
        0.3 + (p >= 0.45 && p < 0.85 ? 0.8 : 0) + chargeGlowRef.current * 0.4;
    }

    if (phoneScreenRef.current) {
      phoneScreenRef.current.emissiveIntensity = 0.35 + chargeGlowRef.current * 0.95;
    }
  });

  return (
    <group rotation={[0.32, -0.25, 0]}>
      {/* Base Tile Housing */}
      <Box args={[1.35, 0.16, 1.35]} position={[-1.55, -0.34, 0]}>
        <meshStandardMaterial color="#0f172a" metalness={0.45} roughness={0.5} />
      </Box>

      {/* Piezoelectric Discs */}
      {[
        [-1.85, -0.15, -0.3],
        [-1.25, -0.15, -0.3],
        [-1.85, -0.15, 0.3],
        [-1.25, -0.15, 0.3],
      ].map((pos, idx) => (
        <Cylinder
          key={idx}
          args={[0.16, 0.16, 0.08, 16]}
          position={pos as [number, number, number]}
        >
          <meshStandardMaterial color="#eab308" metalness={0.6} roughness={0.3} />
        </Cylinder>
      ))}

      {/* Pressable Footstep Tile */}
      <Box
        ref={tileRef}
        args={[1.3, 0.13, 1.3]}
        position={[-1.55, 0.24, 0]}
        onClick={onPress}
      >
        <meshStandardMaterial
          color="#1d4ed8"
          emissive="#2563eb"
          emissiveIntensity={0.28}
          roughness={0.3}
          metalness={0.45}
        />
      </Box>

      {/* Conduit Line: Piezo -> LiFePO4 -> Device */}
      <Line
        points={[
          [-1.55, -0.22, 0],
          [0, -0.22, 0],
          [1.55, -0.22, 0],
        ]}
        color="#22d3ee"
        lineWidth={1.6}
      />

      {/* Pulse 1: Tile -> Storage */}
      <Sphere
        ref={pulseToBatteryRef}
        args={[0.1, 16, 16]}
        position={[-1.55, -0.22, 0]}
        visible={false}
      >
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#22d3ee"
          emissiveIntensity={1.2}
        />
      </Sphere>

      {/* Pulse 2: Storage -> Electrical Device */}
      <Sphere
        ref={pulseToDeviceRef}
        args={[0.1, 16, 16]}
        position={[0, -0.22, 0]}
        visible={false}
      >
        <meshStandardMaterial
          color="#34d399"
          emissive="#10b981"
          emissiveIntensity={1.2}
        />
      </Sphere>

      {/* LiFePO4 Storage + Arduino Power Management Unit */}
      <RoundedBox args={[0.85, 0.62, 0.72]} radius={0.08} position={[0, -0.02, 0]}>
        <meshStandardMaterial color="#0f172a" metalness={0.45} roughness={0.4} />
      </RoundedBox>
      <Box args={[0.62, 0.14, 0.04]} position={[0, 0.05, 0.37]}>
        <meshStandardMaterial
          ref={batteryBarRef}
          color="#10b981"
          emissive="#10b981"
          emissiveIntensity={0.35}
        />
      </Box>
      <Html center position={[0, 0.56, 0]} distanceFactor={6}>
        <div className="pointer-events-none whitespace-nowrap rounded-md border border-slate-700/80 bg-slate-950/90 px-2 py-0.5 text-[10px] text-emerald-300">
          LiFePO4 Storage
        </div>
      </Html>

      {/* Charging Dock + Mobile Phone / Electrical Device Load */}
      <Box args={[0.92, 0.14, 0.92]} position={[1.55, -0.28, 0]}>
        <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.4} />
      </Box>

      {device === 'mobile' ? (
        <group position={[1.55, 0.2, 0]} rotation={[-0.2, 0, 0]}>
          <RoundedBox args={[0.56, 0.92, 0.08]} radius={0.05}>
            <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.25} />
          </RoundedBox>
          <Box args={[0.46, 0.76, 0.02]} position={[0, 0, 0.045]}>
            <meshStandardMaterial
              ref={phoneScreenRef}
              color="#0284c7"
              emissive="#22d3ee"
              emissiveIntensity={0.35}
            />
          </Box>
        </group>
      ) : (
        <group position={[1.55, 0.12, 0]}>
          <Cylinder args={[0.26, 0.3, 0.22, 20]} position={[0, -0.18, 0]}>
            <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.35} />
          </Cylinder>
          <Sphere args={[0.26, 20, 20]} position={[0, 0.14, 0]}>
            <meshStandardMaterial
              ref={phoneScreenRef}
              color="#38bdf8"
              emissive="#22d3ee"
              emissiveIntensity={0.35}
            />
          </Sphere>
        </group>
      )}

      <Html center position={[1.55, 0.88, 0]} distanceFactor={6}>
        <div className="pointer-events-none whitespace-nowrap rounded-md border border-slate-700/80 bg-slate-950/90 px-2 py-0.5 text-[10px] text-cyan-200">
          {device === 'mobile' ? 'Mobile Device Charging' : 'Low-Power Load'}
        </div>
      </Html>
    </group>
  );
}

export default function FootstepTileScene() {
  const [pulseCount, setPulseCount] = useState(0);
  const [deliveredCount, setDeliveredCount] = useState(0);
  const [device, setDevice] = useState<DeviceTarget>('mobile');

  return (
    <div className="relative h-full w-full">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.85, 4.9], fov: 42 }}>
        <ambientLight intensity={0.75} />
        <directionalLight position={[4, 5, 4]} intensity={1.1} color="#e0f2fe" />
        <pointLight position={[-2, 2, 2]} intensity={0.6} color="#22d3ee" />
        <PiezoChargingSystem
          pressPulse={pulseCount}
          device={device}
          onPress={() => setPulseCount((c) => c + 1)}
          onChargeDelivered={() => setDeliveredCount((c) => c + 1)}
        />
      </Canvas>

      <div className="absolute inset-x-3 bottom-3 z-10 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-700/70 bg-slate-950/85 px-3 py-2">
        <div className="flex items-center gap-2 text-[11px] text-slate-300">
          <span className="font-mono text-emerald-300">
            Cycles: {deliveredCount}
          </span>
          <div className="flex rounded-md border border-slate-700/80 bg-slate-900 p-0.5 text-[10px]">
            <button
              type="button"
              onClick={() => setDevice('mobile')}
              className={`rounded px-2 py-0.5 font-medium ${
                device === 'mobile' ? 'bg-cyan-600 text-white' : 'text-slate-300'
              }`}
            >
              Mobile
            </button>
            <button
              type="button"
              onClick={() => setDevice('led')}
              className={`rounded px-2 py-0.5 font-medium ${
                device === 'led' ? 'bg-cyan-600 text-white' : 'text-slate-300'
              }`}
            >
              DC Load
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPulseCount((c) => c + 1)}
          className="shrink-0 rounded-lg border border-cyan-400/50 bg-cyan-500/15 px-3 py-1 text-[11px] font-semibold text-cyan-200 transition hover:bg-cyan-500/25"
        >
          Step on Tile → Charge
        </button>
      </div>
    </div>
  );
}
