import { useCallback, useDeferredValue, useId, useImperativeHandle, useRef, useState } from 'react';
import type { Dispatch, RefObject, SetStateAction, Ref } from 'react';
import { ComboboxContext } from './Combobox.context';
import type {
  ComboboxContextValue,
  ComboboxMoveAction,
  ComboboxOptionRecord,
} from './Combobox.context';
import type { ComboboxHandle, ComboboxRootProps, ComboboxValue } from './Combobox.types';
import './Combobox.css';

type ActiveOptionSetter = Dispatch<SetStateAction<string | null>>;
type ComboboxContextValueInput = Omit<ComboboxContextValue, 'inputRef' | 'open' | 'disabled'> & {
  open: boolean;
};

function useComboboxValueState(props: ComboboxRootProps) {
  const [uncontrolledValue, setUncontrolledValue] = useState<ComboboxValue | null>(
    () => props.defaultValue ?? null,
  );
  const selectedValue = props.value === undefined ? uncontrolledValue : props.value;

  function commitValue(value: ComboboxValue | null) {
    if (props.value !== undefined) {
      props.onValueChange(value);
      return;
    }

    setUncontrolledValue(value);
    props.onValueChange?.(value);
  }

  return { selectedValue, commitValue };
}

function useComboboxQueryState(setActiveOptionId: ActiveOptionSetter) {
  const [query, setQuery] = useState('');

  function onQueryChange(nextQuery: string) {
    setQuery(nextQuery);
    setActiveOptionId(null);
  }

  return { query, onQueryChange };
}

function useComboboxOptionRegistry(query: string, setActiveOptionId: ActiveOptionSetter) {
  const [options, setOptions] = useState<ComboboxOptionRecord[]>([]);
  const normalizedQuery = query.toLowerCase();

  function isOptionVisible(id: string) {
    const option = options.find((registeredOption) => registeredOption.id === id);
    return option !== undefined && option.textValue.toLowerCase().includes(normalizedQuery);
  }

  const registerOption = useCallback(
    (option: ComboboxOptionRecord) => {
      setOptions((currentOptions) => {
        const existingIndex = currentOptions.findIndex(
          (registeredOption) => registeredOption.id === option.id,
        );

        if (existingIndex === -1) {
          return [...currentOptions, option];
        }

        return currentOptions.map((registeredOption, index) =>
          index === existingIndex ? option : registeredOption,
        );
      });
      setActiveOptionId((currentId) =>
        currentId === option.id &&
        (option.disabled || !option.textValue.toLowerCase().includes(normalizedQuery))
          ? null
          : currentId,
      );

      return () => {
        setOptions((currentOptions) =>
          currentOptions.filter((registeredOption) => registeredOption.id !== option.id),
        );
        setActiveOptionId((currentId) => (currentId === option.id ? null : currentId));
      };
    },
    [normalizedQuery, setActiveOptionId],
  );

  const hasVisibleOptions = options.some((option) =>
    option.textValue.toLowerCase().includes(normalizedQuery),
  );

  return { options, hasVisibleOptions, isOptionVisible, registerOption };
}

function getNextOptionIndex(action: ComboboxMoveAction, currentIndex: number, optionCount: number) {
  switch (action) {
    case 'first':
      return 0;
    case 'last':
      return optionCount - 1;
    case 'next':
      return currentIndex < 0 ? 0 : Math.min(currentIndex + 1, optionCount - 1);
    case 'previous':
      return currentIndex < 0 ? optionCount - 1 : Math.max(currentIndex - 1, 0);
  }
}

function getEnabledOptions(options: ComboboxOptionRecord[], query: string) {
  return options.filter(
    (option) => !option.disabled && option.textValue.toLowerCase().includes(query.toLowerCase()),
  );
}

function useComboboxActiveOption(
  options: ComboboxOptionRecord[],
  query: string,
  activeOptionId: string | null,
  setActiveOptionId: ActiveOptionSetter,
  selectOption: (value: ComboboxValue) => void,
) {
  function moveActiveOption(action: ComboboxMoveAction) {
    const enabledOptions = getEnabledOptions(options, query);

    if (enabledOptions.length === 0) {
      setActiveOptionId(null);
      return;
    }

    const currentIndex = enabledOptions.findIndex((option) => option.id === activeOptionId);
    const nextIndex = getNextOptionIndex(action, currentIndex, enabledOptions.length);
    setActiveOptionId(enabledOptions[nextIndex]?.id ?? null);
  }

  function selectActiveOption() {
    const activeOption = options.find((option) => option.id === activeOptionId);
    if (
      activeOption &&
      !activeOption.disabled &&
      activeOption.textValue.toLowerCase().includes(query.toLowerCase())
    ) {
      selectOption(activeOption.value);
    }
  }

  return { moveActiveOption, selectActiveOption };
}

function useComboboxOpenState(
  props: ComboboxRootProps,
  commitValue: (value: ComboboxValue | null) => void,
  setActiveOptionId: ActiveOptionSetter,
) {
  const [open, setOpen] = useState(false);

  function selectOption(value: ComboboxValue) {
    if (props.disabled) {
      return;
    }

    commitValue(value);
    setOpen(false);
    setActiveOptionId(null);
  }

  function onOpenChange(nextOpen: boolean) {
    setOpen(props.disabled ? false : nextOpen);
    if (!nextOpen || props.disabled) {
      setActiveOptionId(null);
    }
  }

  return { open, selectOption, onOpenChange };
}

function createComboboxContextValue(
  props: ComboboxRootProps,
  contextValue: ComboboxContextValueInput,
): Omit<ComboboxContextValue, 'inputRef'> {
  return {
    ...contextValue,
    open: contextValue.open && !props.disabled,
    disabled: props.disabled ?? false,
  };
}

function createComboboxHandle(inputRef: RefObject<HTMLInputElement | null>): ComboboxHandle {
  return {
    focus: () => inputRef.current?.focus(),
  };
}

function useComboboxInputRef(rootRef: Ref<ComboboxHandle> | undefined) {
  const inputRef = useRef<HTMLInputElement>(null);
  useImperativeHandle<ComboboxHandle, ComboboxHandle>(
    rootRef,
    () => createComboboxHandle(inputRef),
    [inputRef],
  );

  return inputRef;
}

export function ComboboxRoot({ ref: rootRef, ...props }: ComboboxRootProps) {
  const [activeOptionId, setActiveOptionId] = useState<string | null>(null);
  const { selectedValue, commitValue } = useComboboxValueState(props);
  const { open, selectOption, onOpenChange } = useComboboxOpenState(
    props,
    commitValue,
    setActiveOptionId,
  );
  const { query, onQueryChange } = useComboboxQueryState(setActiveOptionId);
  const deferredQuery = useDeferredValue(query);
  const isQueryPending = deferredQuery !== query;
  const { options, hasVisibleOptions, isOptionVisible, registerOption } = useComboboxOptionRegistry(
    deferredQuery,
    setActiveOptionId,
  );
  const inputRef = useComboboxInputRef(rootRef);
  const listId = useId();
  const { moveActiveOption, selectActiveOption } = useComboboxActiveOption(
    options,
    deferredQuery,
    activeOptionId,
    setActiveOptionId,
    selectOption,
  );
  const contextValue: ComboboxContextValue = {
    ...createComboboxContextValue(props, {
      open,
      selectedValue,
      query,
      isQueryPending,
      hasVisibleOptions,
      listId,
      activeOptionId,
      registerOption,
      isOptionVisible,
      onQueryChange,
      onOpenChange,
      selectOption,
      moveActiveOption,
      setActiveOptionId,
      selectActiveOption,
    }),
    inputRef,
  };

  return <ComboboxContext.Provider value={contextValue}>{props.children}</ComboboxContext.Provider>;
}
