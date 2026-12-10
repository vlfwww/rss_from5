import { useId } from 'react';
import type { ChangeEvent, KeyboardEventHandler } from 'react';
import type { ComboboxContextValue } from './Combobox.context';
import type { ComboboxInputProps } from './Combobox.types';
import { useComboboxContext } from './Combobox.context';

function handleArrowKey(
  event: Parameters<KeyboardEventHandler<HTMLInputElement>>[0],
  context: ComboboxContextValue,
) {
  if (event.key === 'ArrowDown') {
    event.preventDefault();
    if (context.open) {
      context.moveActiveOption('next');
    } else {
      context.onOpenChange(true);
      context.moveActiveOption('first');
    }
    return true;
  }

  if (event.key === 'ArrowUp') {
    event.preventDefault();
    if (context.open) {
      context.moveActiveOption('previous');
    } else {
      context.onOpenChange(true);
      context.moveActiveOption('last');
    }
    return true;
  }

  return false;
}

function createKeyDownHandler(
  context: ComboboxContextValue,
  disabled: boolean,
  onKeyDown: ComboboxInputProps['onKeyDown'],
): KeyboardEventHandler<HTMLInputElement> {
  return (event) => {
    onKeyDown?.(event);
    if (disabled || event.defaultPrevented || handleArrowKey(event, context)) {
      return;
    }

    switch (event.key) {
      case 'Home':
        if (context.open) {
          event.preventDefault();
          context.moveActiveOption('first');
        }
        break;
      case 'End':
        if (context.open) {
          event.preventDefault();
          context.moveActiveOption('last');
        }
        break;
      case 'Enter':
        if (context.open && context.activeOptionId !== null) {
          event.preventDefault();
          context.selectActiveOption();
        }
        break;
      case 'Escape':
        if (context.open) {
          event.preventDefault();
          context.onOpenChange(false);
        }
        break;
    }
  };
}

function createChangeHandler(
  context: ComboboxContextValue,
  disabled: boolean,
  onInputValueChange: ComboboxInputProps['onInputValueChange'],
) {
  return (event: ChangeEvent<HTMLInputElement>) => {
    if (disabled) {
      return;
    }

    const nextValue = event.target.value;
    context.onQueryChange(nextValue);
    onInputValueChange?.(nextValue);
    if (!context.open) {
      context.onOpenChange(true);
    }
  };
}

function getInputProps(
  props: ComboboxInputProps,
  context: ComboboxContextValue,
  generatedId: string,
) {
  const { id, disabled: propDisabled, onInputValueChange, onKeyDown, ...restProps } = props;
  const disabled = Boolean(context.disabled || propDisabled);

  return {
    ...restProps,
    ref: context.inputRef,
    id: id ?? generatedId,
    type: restProps.type ?? 'text',
    disabled,
    value: context.query,
    role: 'combobox' as const,
    'aria-autocomplete': 'list' as const,
    'aria-expanded': context.open,
    'aria-controls': context.listId,
    'aria-activedescendant': context.open ? (context.activeOptionId ?? undefined) : undefined,
    onChange: createChangeHandler(context, disabled, onInputValueChange),
    onKeyDown: createKeyDownHandler(context, disabled, onKeyDown),
  };
}

export function ComboboxInput(props: ComboboxInputProps) {
  const generatedId = useId();
  const context = useComboboxContext();

  return <input {...getInputProps(props, context, generatedId)} />;
}
