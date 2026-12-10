import { Component, type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useDeviceCapability } from '../../hooks/useDeviceCapability';
import { cn } from '../../utils/cn';
import { AmbientField } from './AmbientField';
import { PrecisionCore, type PointerTarget } from './PrecisionCore';

interface BoundaryProps {
  onError?: () => void;
  children: ReactNode;
}

interface BoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError?.();
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

function FirstFrameNotifier({ onPainted }: { onPainted: () => void }) {
  const notifiedRef = useRef(false);

  useFrame(() => {
    if (!notifiedRef.current) {
      notifiedRef.current = true;
      window.requestAnimationFrame(() => {
        onPainted();
      });
    }
  });

  return null;
}

interface HeroCanvasProps {
  onReady?: () => void;
  onFallback?: () => void;
}

export default function HeroCanvas({ onReady, onFallback }: HeroCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<PointerTarget>({ x: 0, y: 0 });
  const readyFiredRef = useRef(false);
  const [inView, setInView] = useState(true);
  const [isPainted, setIsPainted] = useState(false);
  const { prefersReducedMotion, supportsWebGL, isCompactViewport } = useDeviceCapability();

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.05 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!supportsWebGL || prefersReducedMotion) {
      onFallback?.();
    }
  }, [supportsWebGL, prefersReducedMotion, onFallback]);

  const notifyReadyOnce = useCallback(() => {
    if (readyFiredRef.current) return;
    readyFiredRef.current = true;
    onReady?.();
  }, [onReady]);

  // Safety fallback in case transitionend is skipped by the browser
  useEffect(() => {
    if (!isPainted) return;
    const timer = window.setTimeout(notifyReadyOnce, 560);
    return () => window.clearTimeout(timer);
  }, [isPainted, notifyReadyOnce]);

  const handleFirstFramePainted = useCallback(() => {
    setIsPainted(true);
  }, []);

  if (!supportsWebGL || prefersReducedMotion) {
    return null;
  }

  const handleTransitionEnd = (event: React.TransitionEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget && event.propertyName === 'opacity' && isPainted) {
      notifyReadyOnce();
    }
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current = { x: nx, y: ny };
  };

  const handlePointerLeave = () => {
    pointerRef.current = { x: 0, y: 0 };
  };

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onTransitionEnd={handleTransitionEnd}
      className={cn(
        'w-full h-full bg-[var(--bg-charcoal)] touch-pan-y transition-opacity duration-500 ease-out',
        isPainted ? 'opacity-100' : 'opacity-0',
      )}
      aria-hidden="true"
    >
      <CanvasErrorBoundary onError={onFallback}>
        <Canvas
          frameloop={inView ? 'always' : 'never'}
          dpr={isCompactViewport ? [1, 1.25] : [1, 1.75]}
          camera={{ position: [0, 0, 5.2], fov: 40 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
        >
          <FirstFrameNotifier onPainted={handleFirstFramePainted} />
          <PrecisionCore pointerRef={pointerRef} compact={isCompactViewport} />
          <AmbientField compact={isCompactViewport} />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
