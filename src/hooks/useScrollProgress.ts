import { useEffect, useRef, useState, useCallback } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ScrollProgressOptions {
  trigger: string | HTMLElement;
  start?: string;
  end?: string;
  scrub?: number | boolean;
}

interface ScrollProgressResult {
  progress: number;
  isActive: boolean;
  direction: 'up' | 'down';
}

/**
 * Custom hook providing normalized scroll progress (0→1) for any trigger element.
 * Wraps GSAP ScrollTrigger with a React-friendly API.
 */
export function useScrollProgress(options: ScrollProgressOptions): ScrollProgressResult {
  const [state, setState] = useState<ScrollProgressResult>({
    progress: 0,
    isActive: false,
    direction: 'down',
  });

  const stateRef = useRef(state);

  const updateState = useCallback((update: Partial<ScrollProgressResult>) => {
    const next = { ...stateRef.current, ...update };
    stateRef.current = next;
    setState(next);
  }, []);

  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: options.trigger,
      start: options.start || 'top bottom',
      end: options.end || 'bottom top',
      scrub: options.scrub ?? true,
      onUpdate: (self) => {
        updateState({
          progress: self.progress,
          isActive: self.isActive,
          direction: self.direction === 1 ? 'down' : 'up',
        });
      },
      onEnter: () => updateState({ isActive: true }),
      onLeave: () => updateState({ isActive: false }),
      onEnterBack: () => updateState({ isActive: true }),
      onLeaveBack: () => updateState({ isActive: false }),
    });

    return () => {
      trigger.kill();
    };
  }, [options.trigger, options.start, options.end, options.scrub, updateState]);

  return state;
}
