import { ReactNode, Suspense, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useWebGLSupport } from '../../hooks/useWebGLSupport';
import { SimulationBadge } from './SimulationBadge';

interface LazyCanvasProps {
  children: ReactNode;
  fallback: ReactNode;
  simulationLabel?: string;
  heightClass?: string;
  ariaLabel: string;
}

export function LazyCanvas({
  children,
  fallback,
  simulationLabel = 'Illustrative simulation',
  heightClass = 'h-80 sm:h-[22rem]',
  ariaLabel,
}: LazyCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hasError, setHasError] = useState(false);
  const reducedMotion = useReducedMotion();
  const webGLSupported = useWebGLSupport();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setIsVisible(entry.isIntersecting);
        }
      },
      { rootMargin: '120px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const canRender3D = isVisible && webGLSupported && !reducedMotion && !hasError;

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label={ariaLabel}
      className={`relative w-full overflow-hidden rounded-2xl border border-slate-700/40 bg-[#060b1c] ${heightClass}`}
    >
      <div className="pointer-events-none absolute left-3 top-3 z-10">
        <SimulationBadge label={simulationLabel} />
      </div>

      {canRender3D ? (
        <Suspense fallback={fallback}>
          <div
            className="h-full w-full"
            onError={() => setHasError(true)}
          >
            {children}
          </div>
        </Suspense>
      ) : (
        fallback
      )}
    </div>
  );
}
