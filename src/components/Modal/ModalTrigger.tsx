import type { MouseEvent } from 'react';
import { useModalContext } from './Modal.context';
import type { ModalTriggerProps } from './Modal.types';

export function ModalTrigger({ children, className }: ModalTriggerProps) {
  const { open, setOpen, contentId, triggerRef } = useModalContext();

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (open) {
      return;
    }

    triggerRef.current = event.currentTarget;
    setOpen(true);
  }

  return (
    <button
      type="button"
      className={className}
      aria-haspopup="dialog"
      aria-expanded={open}
      aria-controls={contentId}
      onClick={handleClick}
    >
      {children}
    </button>
  );
}
