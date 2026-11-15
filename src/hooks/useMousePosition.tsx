import { useEffect, useRef, useCallback, createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

interface MouseState {
  x: number;
  y: number;
  normalizedX: number; // -1 to 1
  normalizedY: number; // -1 to 1
  velocityX: number;
  velocityY: number;
  isTouch: boolean;
}

const defaultState: MouseState = {
  x: 0,
  y: 0,
  normalizedX: 0,
  normalizedY: 0,
  velocityX: 0,
  velocityY: 0,
  isTouch: false,
};

const MouseContext = createContext<MouseState>(defaultState);

const LERP_FACTOR = 0.12;

export function MouseProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<MouseState>(defaultState);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });
  const prevRef = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number>(0);

  const tick = useCallback(() => {
    const prev = { ...currentRef.current };

    currentRef.current.x += (targetRef.current.x - currentRef.current.x) * LERP_FACTOR;
    currentRef.current.y += (targetRef.current.y - currentRef.current.y) * LERP_FACTOR;

    const vx = currentRef.current.x - prev.x;
    const vy = currentRef.current.y - prev.y;

    setState({
      x: currentRef.current.x,
      y: currentRef.current.y,
      normalizedX: (currentRef.current.x / window.innerWidth) * 2 - 1,
      normalizedY: (currentRef.current.y / window.innerHeight) * 2 - 1,
      velocityX: vx,
      velocityY: vy,
      isTouch: false,
    });

    prevRef.current = prev;
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      targetRef.current.x = e.clientX;
      targetRef.current.y = e.clientY;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        targetRef.current.x = e.touches[0].clientX;
        targetRef.current.y = e.touches[0].clientY;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, [tick]);

  return (
    <MouseContext.Provider value={state}>
      {children}
    </MouseContext.Provider>
  );
}

/**
 * Hook to access centralized, lerp-smoothed mouse/touch position.
 * Must be used within a MouseProvider.
 */
export function useMousePosition(): MouseState {
  return useContext(MouseContext);
}
