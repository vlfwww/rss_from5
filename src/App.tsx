import { useState } from 'react';
import type { ComboboxValue } from './components/Combobox/Combobox.types';
import { FilteredList } from './components/FilteredList/FilteredList';
import { scenarioCatalog } from './components/FilteredList/catalog';
import { AccordionShowcase } from './showcase/AccordionShowcase';
import { ComboboxShowcase } from './showcase/ComboboxShowcase';
import { ModalShowcase } from './showcase/ModalShowcase';
import './App.css';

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
