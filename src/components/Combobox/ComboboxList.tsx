import { useComboboxContext } from './Combobox.context';
import type { ComboboxListProps } from './Combobox.types';

/* oxlint-disable jsx-a11y/prefer-tag-over-role -- The custom listbox is connected to its input through aria-controls. */
export function ComboboxList({ children, ...props }: ComboboxListProps) {
  const { listId, open, isQueryPending } = useComboboxContext();

  return (
    <div {...props} id={listId} role="listbox" hidden={!open} aria-busy={isQueryPending}>
      {children}
    </div>
  );
}
