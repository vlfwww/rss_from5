import { createContext, useContext } from 'react';
import type { RefObject } from 'react';
import type { AccordionValue } from './Accordion.types';

export interface AccordionContextValue {
  loop: boolean;
  rootRef: RefObject<HTMLDivElement | null>;
  value: AccordionValue;
  toggleValue: (value: string) => void;
}

export const AccordionContext = createContext<AccordionContextValue | null>(null);

export function useAccordionContext(): AccordionContextValue {
  const context = useContext(AccordionContext);

  if (!context) {
    throw new Error('Accordion parts must be rendered inside Accordion.');
  }

  return context;
}
