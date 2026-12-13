import { useComboboxContext } from './Combobox.context';
import type { ComboboxEmptyProps } from './Combobox.types';

export function ComboboxEmpty({ children, ...props }: ComboboxEmptyProps) {
  const { hasVisibleOptions, open } = useComboboxContext();

  return (
    <output {...props} aria-live="polite" hidden={!open || hasVisibleOptions}>
      {children}
    </output>
  );
}
