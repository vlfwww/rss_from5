import { useModalContext } from './Modal.context';
import type { ModalCloseProps } from './Modal.types';

export function ModalClose({ children, className }: ModalCloseProps) {
  const { setOpen } = useModalContext();

  return (
    <button type="button" className={className} onClick={() => setOpen(false)}>
      {children}
    </button>
  );
}
