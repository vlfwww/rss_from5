import { useId, useRef, useState } from 'react';
import { ModalContext } from './Modal.context';
import type { ModalRootProps } from './Modal.types';

export function ModalRoot(props: ModalRootProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(props.defaultOpen ?? false);
  const open = props.open ?? uncontrolledOpen;
  const id = useId();
  const titleId = `${id}-title`;
  const contentId = `${id}-content`;
  const triggerRef = useRef<HTMLButtonElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  function setOpen(nextOpen: boolean) {
    if (props.open !== undefined) {
      props.onOpenChange(nextOpen);
      return;
    }

    setUncontrolledOpen(nextOpen);
    props.onOpenChange?.(nextOpen);
  }

  return (
    <ModalContext.Provider value={{ open, setOpen, titleId, contentId, triggerRef, contentRef }}>
      {props.children}
    </ModalContext.Provider>
  );
}
