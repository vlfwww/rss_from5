import { useId } from 'react';
import { AccordionItemContext } from './AccordionItem.context';
import type { AccordionItemProps } from './Accordion.types';

export function AccordionItem({
  children,
  className,
  disabled = false,
  value,
}: AccordionItemProps) {
  const id = useId();

  return (
    <AccordionItemContext.Provider
      value={{
        value,
        disabled,
        triggerId: `${id}-trigger`,
        panelId: `${id}-panel`,
      }}
    >
      <div className={className}>{children}</div>
    </AccordionItemContext.Provider>
  );
}
