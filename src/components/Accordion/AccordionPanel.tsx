import { useAccordionContext } from './Accordion.context';
import { useAccordionItemContext } from './AccordionItem.context';
import type { AccordionPanelProps } from './Accordion.types';

export function AccordionPanel({ children, className }: AccordionPanelProps) {
  const { value } = useAccordionContext();
  const { panelId, triggerId, value: itemValue } = useAccordionItemContext();

  return (
    <section
      id={panelId}
      className={className}
      aria-labelledby={triggerId}
      hidden={!value.includes(itemValue)}
    >
      {children}
    </section>
  );
}
