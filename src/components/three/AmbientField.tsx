import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Points } from 'three';

interface AmbientFieldProps {
  compact?: boolean;
}

export function AmbientField({ compact = false }: AmbientFieldProps) {
  const pointsRef = useRef<Points>(null);

  const count = compact ? 64 : 150;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Deterministic golden-angle orbital disk distribution (no random flicker across renders)
      const angle = i * 2.399963229728653;
      const radius = 2.4 + ((i * 73) % 100) * 0.022;
      const height = (((i * 37) % 100) / 100 - 0.5) * 1.6;
      arr[i * 3] = Math.cos(angle) * radius;
      arr[i * 3 + 1] = height;
      arr[i * 3 + 2] = Math.sin(angle) * radius;
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.035;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#94a3b8"
        size={compact ? 0.028 : 0.022}
        transparent
        opacity={0.42}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
