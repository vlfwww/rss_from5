import type { ReactNode } from 'react';

export type AccordionValue = string[];

export interface AccordionBaseProps {
  children: ReactNode;
  className?: string;
  loop?: boolean;
}

export interface AccordionControlledProps extends AccordionBaseProps {
  value: AccordionValue;
  onValueChange: (value: AccordionValue) => void;
  defaultValue?: never;
}

export interface AccordionUncontrolledProps extends AccordionBaseProps {
  defaultValue?: AccordionValue;
  onValueChange?: (value: AccordionValue) => void;
  value?: never;
}

export interface AccordionItemProps {
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  value: string;
}

export interface AccordionTriggerProps {
  children: ReactNode;
  className?: string;
}

export interface AccordionPanelProps {
  children: ReactNode;
  className?: string;
}

export type AccordionProps = AccordionControlledProps | AccordionUncontrolledProps;
