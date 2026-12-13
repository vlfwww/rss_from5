import { useModalContext } from './Modal.context';
import type { ModalTitleProps } from './Modal.types';

export function ModalTitle({ as: Heading = 'h2', children, className }: ModalTitleProps) {
  const { titleId } = useModalContext();

  return (
    <Heading id={titleId} className={className}>
      {children}
    </Heading>
  );
}
