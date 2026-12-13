import { useRef, useState } from 'react';
import { AccordionContext } from './Accordion.context';
import type { AccordionProps, AccordionValue } from './Accordion.types';
import './Accordion.css';

export function Accordion(props: AccordionProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [uncontrolledValue, setUncontrolledValue] = useState<AccordionValue>(() => [
    ...(props.defaultValue ?? []),
  ]);
  const value = props.value ?? uncontrolledValue;

  function toggleValue(itemValue: string) {
    const nextValue = value.includes(itemValue)
      ? value.filter((openValue) => openValue !== itemValue)
      : [...value, itemValue];

    if (props.value !== undefined) {
      props.onValueChange(nextValue);
      return;
    }

    setUncontrolledValue(nextValue);
    props.onValueChange?.(nextValue);
  }

  return (
    <AccordionContext.Provider value={{ value, toggleValue, rootRef, loop: props.loop ?? false }}>
      <div ref={rootRef} data-accordion-root="" className={props.className}>
        {props.children}
      </div>
    </AccordionContext.Provider>
  );
}
