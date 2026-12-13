import { useId, useState } from 'react';
import { Modal } from './components/Modal';
import { Accordion } from './components/Accordion/Accordion';
import { AccordionItem } from './components/Accordion/AccordionItem';
import { AccordionPanel } from './components/Accordion/AccordionPanel';
import { AccordionTrigger } from './components/Accordion/AccordionTrigger';
import { Combobox } from './components/Combobox';
import type { ComboboxValue } from './components/Combobox/Combobox.types';
import { FilteredList } from './components/FilteredList/FilteredList';
import { scenarioCatalog } from './components/FilteredList/catalog';
import './App.css';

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

const colorOptions = [
  { value: 'ocean-blue', label: 'Ocean Blue', swatch: '#2563eb' },
  { value: 'coral', label: 'Coral', swatch: '#f97360' },
  { value: 'forest-green', label: 'Forest Green', swatch: '#15803d' },
  { value: 'golden-amber', label: 'Golden Amber', swatch: '#d97706' },
];

interface ComboboxShowcaseProps {
  selectedValue: ComboboxValue | null;
  onValueChange: (value: ComboboxValue | null) => void;
}

function SessionInformation() {
  return (
    <>
      <p>
        Before starting the session, review the selected parameters and make sure they match the
        current task. These settings can be reviewed before confirmation.
      </p>
      <p>
        Standard mode is suitable for everyday work and preserves the familiar interaction order.
        For more complex tasks, you can choose extended verification mode.
      </p>
      <p>
        Parameter changes apply only within this demonstration. Closing the window returns you to
        the button that opened the dialog.
      </p>
      <p>
        If the content does not fit by height, the dialog limits its size and scrolls the internal
        area without moving actions beyond the viewport.
      </p>
      <p>
        Keyboard navigation stays inside the dialog. Use Tab and Shift+Tab to move between
        accessible elements, and Escape to close the window.
      </p>
      <p>
        Before confirming, check that the selected command matches the expected result. If the
        conditions have changed, return to the settings and choose an appropriate mode.
      </p>
      <p>
        For long sessions, save intermediate results and regularly check the work status. This helps
        you continue after an interruption without repeating completed steps.
      </p>
      <p>
        If a warning appears, read it fully and check the related parameters. Do not close the
        message until you know whether action is required.
      </p>
      <p>
        After completion, you can return to this page and open the dialog again. The demonstration
        shows how a portal keeps the component in the React tree even though the window is separate.
      </p>
      <p>
        The window limits its height relative to the current viewport. When the window is resized,
        the available space is recalculated and the content remains scrollable.
      </p>
      <p>
        Controls are intentionally placed after the long text. Use the keyboard to make sure the Tab
        cycle does not move to page elements behind the dialog.
      </p>
    </>
  );
}

function SessionOptions() {
  return (
    <fieldset>
      <legend>Parameters</legend>
      <label>
        Verification mode
        <select defaultValue="standard">
          <option value="standard">Standard</option>
          <option value="extended">Extended</option>
        </select>
      </label>
      <label className="modal__checkbox">
        <input type="checkbox" defaultChecked />
        Verify parameters before starting
      </label>
    </fieldset>
  );
}

function ModalShowcase() {
  return (
    <section className="showcase__section" aria-labelledby="modal-showcase-heading">
      <h2 id="modal-showcase-heading">Modal dialog</h2>
      <p>Open the session parameters and explore the dialog with the keyboard.</p>
      <Modal.Root>
        <Modal.Trigger className="modal__trigger">Open long dialog</Modal.Trigger>
        <Modal.Content className="modal__content">
          <Modal.Title className="modal__title">Session terms and parameters</Modal.Title>
          <SessionInformation />
          <SessionOptions />
          <Modal.Close className="modal__close">Close</Modal.Close>
        </Modal.Content>
      </Modal.Root>
    </section>
  );
}

function AccordionShowcase() {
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

function ComboboxShowcase({ selectedValue, onValueChange }: ComboboxShowcaseProps) {
  const selectedColor = colorOptions.find((option) => option.value === selectedValue);
  const inputId = useId();
  const labelId = useId();
  const descriptionId = useId();

  return (
    <section className="showcase__section" aria-labelledby="combobox-heading">
      <h2 id="combobox-heading">Keyboard-first color selection</h2>
      <p id={descriptionId}>Search the palette and use the arrow keys to select a color.</p>
      <div className="combobox">
        <Combobox.Root value={selectedValue} onValueChange={onValueChange}>
          <label id={labelId} htmlFor={inputId}>
            Search colors
          </label>
          <Combobox.Input
            id={inputId}
            className="combobox__input"
            aria-labelledby={labelId}
            aria-describedby={descriptionId}
            placeholder="Type a color name"
          />
          <Combobox.List className="combobox__list" aria-label="Color options">
            {colorOptions.map(({ value, label }) => (
              <Combobox.Option className="combobox__option" key={value} value={value}>
                {label}
              </Combobox.Option>
            ))}
          </Combobox.List>
          <Combobox.Empty className="combobox__empty">No matching colors</Combobox.Empty>
        </Combobox.Root>
      </div>
      <output className="combobox__output">
        <span
          aria-hidden="true"
          style={{
            display: 'inline-block',
            width: '4rem',
            height: '4rem',
            border: '1px solid #64748b',
            borderRadius: '0.5rem',
            backgroundColor: selectedColor?.swatch ?? '#f1f5f9',
            verticalAlign: 'middle',
          }}
        />{' '}
        Selected color: {selectedColor?.label ?? 'None'}
      </output>
    </section>
  );
}

export function App() {
  const [selectedColor, setSelectedColor] = useState<ComboboxValue | null>('ocean-blue');

  return (
    <main className="showcase">
      <header className="showcase__hero">
        <h1>UI Patterns &amp; Advanced Hooks Showcase</h1>
        <p>
          An interactive showcase of accessible compound components and modern React hooks, covering
          modal focus management, keyboard-first selection, and responsive filtering over large
          datasets.
        </p>
      </header>
      <AccordionShowcase />
      <ComboboxShowcase selectedValue={selectedColor} onValueChange={setSelectedColor} />
      <FilteredList items={scenarioCatalog} />
      <ModalShowcase />
    </main>
  );
}
