import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';

export function useOnClickOutside<T extends HTMLElement>(
  ref: RefObject<T | null>,
  onOutsideClick: (event: PointerEvent) => void,
): void {
  const callbackRef = useRef(onOutsideClick);

  useEffect(() => {
    callbackRef.current = onOutsideClick;
  }, [onOutsideClick]);

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      const element = ref.current;

      if (!element || !(event.target instanceof Node) || element.contains(event.target)) {
        return;
      }

      callbackRef.current(event);
    }

    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [ref]);
}
