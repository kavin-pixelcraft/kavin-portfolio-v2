import { useEffect, useMemo, useRef, type MutableRefObject } from 'react';
import { useFrame } from '@react-three/fiber';
import { EdgesGeometry, MathUtils, OctahedronGeometry, type Group, type Mesh } from 'three';

export interface PointerTarget {
  x: number;
  y: number;
}

interface PrecisionCoreProps {
  pointerRef: MutableRefObject<PointerTarget>;
  compact?: boolean;
}

export function PrecisionCore({ pointerRef, compact = false }: PrecisionCoreProps) {
  const rootRef = useRef<Group>(null);
  const coreRef = useRef<Mesh>(null);
  const outerRingRef = useRef<Mesh>(null);
  const innerRingRef = useRef<Mesh>(null);
  const accentRingRef = useRef<Mesh>(null);

  const coreGeometry = useMemo(() => new OctahedronGeometry(0.95, 0), []);
  const coreEdgesGeometry = useMemo(
    () => new EdgesGeometry(coreGeometry, 15),
    [coreGeometry],
  );

  useEffect(() => {
    return () => {
      coreEdgesGeometry.dispose();
      coreGeometry.dispose();
    };
  }, [coreEdgesGeometry, coreGeometry]);

  const outerSegments = compact ? 64 : 112;
  const innerSegments = compact ? 56 : 96;

  const tickTransforms = useMemo(() => {
    return Array.from({ length: 12 }, (_, idx) => {
      const angle = (idx / 12) * Math.PI * 2;
      const r = 2.02;
      return {
        key: idx,
        position: [Math.cos(angle) * r, Math.sin(angle) * r, 0] as const,
        rotation: [0, 0, angle] as const,
      };
    });
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (rootRef.current) {
      const targetRotY = pointerRef.current.x * 0.28;
      const targetRotX = -pointerRef.current.y * 0.2;
      rootRef.current.rotation.y = MathUtils.damp(
        rootRef.current.rotation.y,
        targetRotY,
        4.2,
        dt,
      );
      rootRef.current.rotation.x = MathUtils.damp(
        rootRef.current.rotation.x,
        targetRotX,
        4.2,
        dt,
      );
      rootRef.current.position.y = Math.sin(t * 0.75) * 0.06;
    }

    if (coreRef.current) {
      coreRef.current.rotation.y += dt * 0.22;
      coreRef.current.rotation.z = Math.sin(t * 0.4) * 0.14;
    }

    if (outerRingRef.current) {
      outerRingRef.current.rotation.z -= dt * 0.14;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.x += dt * 0.2;
      innerRingRef.current.rotation.y += dt * 0.12;
    }

    if (accentRingRef.current) {
      accentRingRef.current.rotation.z += dt * 0.26;
    }
  });

  return (
    <group ref={rootRef}>
      {/* Studio three-point lighting calibrated for dark obsidian + brushed titanium */}
      <ambientLight intensity={0.42} color="#b8c4d4" />
      <directionalLight position={[4, 5, 4]} intensity={2.1} color="#eef2f7" />
      <directionalLight position={[-4, -2, 2]} intensity={0.75} color="#64748b" />
      <pointLight position={[-2.6, 1.8, -2.5]} intensity={5.5} distance={9} color="#3b82f6" />
      <pointLight position={[2.4, -2.2, 2.2]} intensity={2.2} distance={8} color="#93c5fd" />

      {/* Central Machined Obsidian Core */}
      <mesh ref={coreRef} geometry={coreGeometry}>
        <meshStandardMaterial
          color="#0d1118"
          metalness={0.88}
          roughness={0.22}
          flatShading
        />
        <lineSegments geometry={coreEdgesGeometry}>
          <lineBasicMaterial color="#60a5fa" transparent opacity={0.55} />
        </lineSegments>
      </mesh>

      {/* Primary Outer Brushed-Titanium Gimbal Ring */}
      <mesh ref={outerRingRef} rotation={[0.42, 0.28, 0]}>
        <torusGeometry args={[1.68, 0.022, 16, outerSegments]} />
        <meshStandardMaterial color="#9aa6b8" metalness={0.92} roughness={0.26} />
      </mesh>

      {/* Secondary Inner Orbital Ring */}
      <mesh ref={innerRingRef} rotation={[1.15, -0.45, 0.3]}>
        <torusGeometry args={[1.34, 0.016, 14, innerSegments]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.85} roughness={0.3} />
      </mesh>

      {/* Restrained Electric-Blue Calibration Arc */}
      <mesh ref={accentRingRef} rotation={[-0.65, 0.5, 0.2]}>
        <torusGeometry args={[1.86, 0.008, 10, outerSegments, Math.PI * 0.72]} />
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.85} />
      </mesh>

      {/* Precision Equatorial Calibration Ticks */}
      <group rotation={[0.42, 0.28, 0]}>
        {tickTransforms.map((tick) => (
          <mesh key={tick.key} position={tick.position} rotation={tick.rotation}>
            <boxGeometry args={[0.06, 0.008, 0.008]} />
            <meshBasicMaterial
              color={tick.key % 3 === 0 ? '#60a5fa' : '#64748b'}
              transparent
              opacity={tick.key % 3 === 0 ? 0.85 : 0.45}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}
