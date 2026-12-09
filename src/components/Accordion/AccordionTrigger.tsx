import type { KeyboardEvent } from 'react';
import { useAccordionContext } from './Accordion.context';
import { useAccordionItemContext } from './AccordionItem.context';
import type { AccordionTriggerProps } from './Accordion.types';

function getEnabledTriggers(root: HTMLDivElement): HTMLButtonElement[] {
  return Array.from(root.querySelectorAll<HTMLButtonElement>('[data-accordion-trigger]')).filter(
    (trigger) => trigger.closest('[data-accordion-root]') === root && !trigger.disabled,
  );
}

function getNextTriggerIndex(
  key: string,
  currentIndex: number,
  length: number,
  loop: boolean,
): number | null {
  let nextIndex: number;

  switch (key) {
    case 'ArrowDown':
      nextIndex = currentIndex + 1;
      break;
    case 'ArrowUp':
      nextIndex = currentIndex - 1;
      break;
    case 'Home':
      return 0;
    case 'End':
      return length - 1;
    default:
      return null;
  }

  if (nextIndex < 0 || nextIndex >= length) {
    return loop ? (nextIndex + length) % length : currentIndex;
  }

  return nextIndex;
}

export function AccordionTrigger({ children, className }: AccordionTriggerProps) {
  const { loop, rootRef, value, toggleValue } = useAccordionContext();
  const { disabled, panelId, triggerId, value: itemValue } = useAccordionItemContext();
  const isExpanded = value.includes(itemValue);

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const root = rootRef.current;

    if (!root) {
      return;
    }

    const triggers = getEnabledTriggers(root);
    const currentIndex = triggers.indexOf(event.currentTarget);

    if (currentIndex === -1) {
      return;
    }

    const nextIndex = getNextTriggerIndex(event.key, currentIndex, triggers.length, loop);

    if (nextIndex === null) {
      return;
    }

    event.preventDefault();
    triggers[nextIndex].focus();
  }

  return (
    <button
      id={triggerId}
      type="button"
      className={className}
      disabled={disabled}
      aria-controls={panelId}
      aria-expanded={isExpanded}
      data-accordion-trigger=""
      onClick={() => toggleValue(itemValue)}
      onKeyDown={handleKeyDown}
    >
      {children}
    </button>
  );
}
