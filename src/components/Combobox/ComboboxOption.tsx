import { useEffect, useId, useRef } from 'react';
import type { RefObject } from 'react';
import { useComboboxContext } from './Combobox.context';
import type { ComboboxContextValue } from './Combobox.context';
import type { ComboboxOptionProps } from './Combobox.types';
import type { ReactNode } from 'react';

/* oxlint-disable jsx-a11y/prefer-tag-over-role -- The active-descendant pattern keeps keyboard focus on the combobox input. */
function getOptionTextValue(children: ReactNode, textValue: string | undefined) {
  if (textValue !== undefined) {
    return textValue;
  }

  if (typeof children === 'string' || typeof children === 'number') {
    return String(children);
  }

  return '';
}

function needsTextValue(children: ReactNode, textValue: string | undefined) {
  return textValue === undefined && typeof children !== 'string' && typeof children !== 'number';
}

function useOptionRegistration(
  registerOption: ComboboxContextValue['registerOption'],
  optionRef: RefObject<HTMLDivElement | null>,
  id: string,
  value: ComboboxOptionProps['value'],
  textValue: string,
  disabled: boolean,
  missingTextValue: boolean,
) {
  useEffect(() => {
    if (missingTextValue && import.meta.env.DEV) {
      console.warn('Combobox.Option with non-text children should provide a textValue prop.');
    }

    return registerOption({ id, value, textValue, disabled, element: optionRef.current });
  }, [disabled, id, missingTextValue, optionRef, registerOption, textValue, value]);
}

function handleOptionClick(
  event: React.MouseEvent<HTMLDivElement>,
  onClick: ComboboxOptionProps['onClick'],
  disabled: boolean,
  visible: boolean,
  selectOption: ComboboxContextValue['selectOption'],
  value: ComboboxOptionProps['value'],
) {
  onClick?.(event);

  if (!event.defaultPrevented && !disabled && visible) {
    selectOption(value);
  }
}

function handleOptionKeyDown(
  event: React.KeyboardEvent<HTMLDivElement>,
  onKeyDown: ComboboxOptionProps['onKeyDown'],
  disabled: boolean,
  selectOption: ComboboxContextValue['selectOption'],
  value: ComboboxOptionProps['value'],
) {
  onKeyDown?.(event);

  if (!event.defaultPrevented && !disabled && (event.key === 'Enter' || event.key === ' ')) {
    event.preventDefault();
    selectOption(value);
  }
}

export function ComboboxOption(props: ComboboxOptionProps) {
  const {
    children,
    disabled = false,
    id,
    onClick,
    onKeyDown,
    textValue: providedTextValue,
    value,
    ...restProps
  } = props;
  const generatedId = useId();
  const optionId = id ?? generatedId;
  const optionRef = useRef<HTMLDivElement>(null);
  const context = useComboboxContext();
  const textValue = getOptionTextValue(children, providedTextValue);
  const isDisabled = disabled || context.disabled;
  const isVisible = context.isOptionVisible(optionId);

  useOptionRegistration(
    context.registerOption,
    optionRef,
    optionId,
    value,
    textValue,
    disabled,
    needsTextValue(children, providedTextValue),
  );

  return (
    <div
      {...restProps}
      ref={optionRef}
      id={optionId}
      role="option"
      aria-selected={context.selectedValue === value}
      aria-disabled={isDisabled || undefined}
      hidden={!isVisible}
      tabIndex={-1}
      onClick={(event) =>
        handleOptionClick(event, onClick, isDisabled, isVisible, context.selectOption, value)
      }
      onKeyDown={(event) =>
        handleOptionKeyDown(event, onKeyDown, isDisabled, context.selectOption, value)
      }
    >
      {children}
    </div>
  );
}
