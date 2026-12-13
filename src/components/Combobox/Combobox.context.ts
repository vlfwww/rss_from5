import { createContext, useContext } from 'react';
import type { RefObject } from 'react';
import type { ComboboxValue } from './Combobox.types';

export interface ComboboxOptionRecord {
  id: string;
  value: ComboboxValue;
  textValue: string;
  disabled: boolean;
  element: HTMLDivElement | null;
}

export type ComboboxMoveAction = 'next' | 'previous' | 'first' | 'last';

export interface ComboboxContextValue {
  open: boolean;
  disabled: boolean;
  selectedValue: ComboboxValue | null;
  query: string;
  isQueryPending: boolean;
  hasVisibleOptions: boolean;
  inputRef: RefObject<HTMLInputElement | null>;
  listId: string;
  activeOptionId: string | null;
  registerOption: (option: ComboboxOptionRecord) => () => void;
  isOptionVisible: (id: string) => boolean;
  onQueryChange: (query: string) => void;
  onOpenChange: (open: boolean) => void;
  selectOption: (value: ComboboxValue) => void;
  moveActiveOption: (action: ComboboxMoveAction) => void;
  setActiveOptionId: (id: string | null) => void;
  selectActiveOption: () => void;
}

export const ComboboxContext = createContext<ComboboxContextValue | null>(null);

export function useComboboxContext(): ComboboxContextValue {
  const context = useContext(ComboboxContext);

  if (!context) {
    throw new Error('Combobox parts must be rendered inside Combobox.Root.');
  }

  return context;
}
