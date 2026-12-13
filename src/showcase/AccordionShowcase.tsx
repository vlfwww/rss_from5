import { Accordion } from '../components/Accordion/Accordion';
import { AccordionItem } from '../components/Accordion/AccordionItem';
import { AccordionPanel } from '../components/Accordion/AccordionPanel';
import { AccordionTrigger } from '../components/Accordion/AccordionTrigger';

const patternExplanations = [
  {
    value: 'composition',
    title: 'Compound Composition & Shared Context',
    description:
      'Splitting widgets like Accordion and Combobox into coordinated subcomponents preserves flexible external markup while keeping state, IDs, and relationships encapsulated inside context.',
  },
  {
    value: 'accessibility',
    title: 'ARIA Semantics & Keyboard-First Navigation',
    description:
      'Explicit ARIA relationships such as aria-expanded, aria-controls, and aria-activedescendant, combined with predictable keyboard shortcuts, keep widgets operable without a pointer.',
  },
  {
    value: 'state-ownership',
    title: 'Single Source of Truth in State Ownership',
    description:
      'In uncontrolled mode a component owns its state; in controlled mode the parent supplies the value and handles change requests, making ownership clear to both sides.',
  },
];

export function AccordionShowcase() {
  return (
    <section className="showcase__section" aria-labelledby="patterns-heading">
      <h2 id="patterns-heading">Patterns behind the components</h2>
      <p>
        Explore the composition and accessibility ideas shared by the widgets in this kit. Open
        multiple topics to compare them.
      </p>
      <Accordion className="accordion" defaultValue={['composition']}>
        {patternExplanations.map(({ value, title, description }) => (
          <AccordionItem className="accordion__item" key={value} value={value}>
            <AccordionTrigger className="accordion__trigger">{title}</AccordionTrigger>
            <AccordionPanel className="accordion__panel">
              <p>{description}</p>
            </AccordionPanel>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
