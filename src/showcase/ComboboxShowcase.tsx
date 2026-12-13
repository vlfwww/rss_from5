import { useId } from 'react';
import { Combobox } from '../components/Combobox';
import type { ComboboxValue } from '../components/Combobox/Combobox.types';

interface ComboboxShowcaseProps {
  selectedValue: ComboboxValue | null;
  onValueChange: (value: ComboboxValue | null) => void;
}

const colorOptions = [
  { value: 'ocean-blue', label: 'Ocean Blue', swatch: '#2563eb' },
  { value: 'coral', label: 'Coral', swatch: '#f97360' },
  { value: 'forest-green', label: 'Forest Green', swatch: '#15803d' },
  { value: 'golden-amber', label: 'Golden Amber', swatch: '#d97706' },
];

export function ComboboxShowcase({ selectedValue, onValueChange }: ComboboxShowcaseProps) {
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
