import { useEffect, useState } from 'react';

export interface DeviceCapability {
  prefersReducedMotion: boolean;
  supportsWebGL: boolean;
  isCompactViewport: boolean;
}

function detectWebGLSupport(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    );
  } catch {
    return false;
  }
}

export function useDeviceCapability(): DeviceCapability {
  const [capability, setCapability] = useState<DeviceCapability>(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const compact =
      typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches;

    return {
      prefersReducedMotion: reduced,
      supportsWebGL: detectWebGLSupport(),
      isCompactViewport: compact,
    };
  });

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const viewportQuery = window.matchMedia('(max-width: 767px)');

    const update = () => {
      setCapability((prev) => ({
        ...prev,
        prefersReducedMotion: motionQuery.matches,
        isCompactViewport: viewportQuery.matches,
      }));
    };

    motionQuery.addEventListener('change', update);
    viewportQuery.addEventListener('change', update);
    return () => {
      motionQuery.removeEventListener('change', update);
      viewportQuery.removeEventListener('change', update);
    };
  }, []);

  return capability;
}
