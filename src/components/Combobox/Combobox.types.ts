import type { ComponentPropsWithoutRef, ReactNode, Ref } from 'react';

export type ComboboxValue = string | number;

export interface ComboboxHandle {
  focus: () => void;
}

export interface ComboboxRootBaseProps {
  /** Disables the entire component. */
  disabled?: boolean;
  /** Compound component parts. */
  children: ReactNode;
  /** Ref for the imperative API. */
  ref?: Ref<ComboboxHandle>;
}

export interface ComboboxControlledValueProps {
  /** Controlled selected value. */
  value: ComboboxValue | null;
  /** Required change handler in controlled mode. */
  onValueChange: (value: ComboboxValue | null) => void;
  defaultValue?: never;
}

export interface ComboboxUncontrolledValueProps {
  value?: never;
  /** Initial value in uncontrolled mode. */
  defaultValue?: ComboboxValue | null;
  /** Optional notification when the value changes. */
  onValueChange?: (value: ComboboxValue | null) => void;
}

export type ComboboxValueProps = ComboboxControlledValueProps | ComboboxUncontrolledValueProps;

export type ComboboxRootProps = ComboboxRootBaseProps & ComboboxValueProps;

export interface ComboboxInputProps extends Omit<
  ComponentPropsWithoutRef<'input'>,
  | 'value'
  | 'defaultValue'
  | 'onChange'
  | 'role'
  | 'aria-expanded'
  | 'aria-controls'
  | 'aria-activedescendant'
  | 'aria-autocomplete'
> {
  onInputValueChange?: (inputValue: string) => void;
}

export interface ComboboxListProps extends Omit<
  ComponentPropsWithoutRef<'div'>,
  'id' | 'hidden' | 'role'
> {
  children: ReactNode;
}

export interface ComboboxOptionProps extends Omit<
  ComponentPropsWithoutRef<'div'>,
  'value' | 'role' | 'children' | 'hidden' | 'aria-selected' | 'aria-disabled'
> {
  value: ComboboxValue;
  textValue?: string;
  disabled?: boolean;
  children: ReactNode;
}

export interface ComboboxEmptyProps extends Omit<ComponentPropsWithoutRef<'output'>, 'hidden'> {
  children: ReactNode;
}
