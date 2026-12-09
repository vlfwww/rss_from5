import type { ReactNode } from 'react';

export interface ModalBaseProps {
  children: ReactNode;
}

export interface ModalControlledProps extends ModalBaseProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultOpen?: never;
}

export interface ModalUncontrolledProps extends ModalBaseProps {
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  open?: never;
}

export type ModalRootProps = ModalControlledProps | ModalUncontrolledProps;

export interface ModalTriggerProps {
  children: ReactNode;
  className?: string;
}

export type ModalTitleHeading = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

export interface ModalTitleProps {
  as?: ModalTitleHeading;
  children: ReactNode;
  className?: string;
}

export interface ModalCloseProps {
  children: ReactNode;
  className?: string;
}

export interface ModalContentProps {
  children: ReactNode;
  className?: string;
}
