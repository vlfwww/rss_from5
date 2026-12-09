import { createContext, useContext } from 'react';

export interface AccordionItemContextValue {
  value: string;
  disabled: boolean;
  triggerId: string;
  panelId: string;
}

export const AccordionItemContext = createContext<AccordionItemContextValue | null>(null);

export function useAccordionItemContext(): AccordionItemContextValue {
  const context = useContext(AccordionItemContext);

  if (!context) {
    throw new Error('Accordion item parts must be rendered inside AccordionItem.');
  }

  return context;
}
