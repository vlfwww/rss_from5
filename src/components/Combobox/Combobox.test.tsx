import { createRef } from 'react';
import type { ComboboxHandle } from './Combobox.types';
import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Combobox } from './Combobox';

it('focuses the input through the imperative handle without opening the list', () => {
  const ref = createRef<ComboboxHandle>();

  render(
    <Combobox.Root ref={ref}>
      <Combobox.Input aria-label="Color" />
      <Combobox.List>
        <Combobox.Option value="red">Red</Combobox.Option>
      </Combobox.List>
      <Combobox.Empty>No matching colors</Combobox.Empty>
    </Combobox.Root>,
  );

  const input = screen.getByRole('combobox', { name: 'Color' });

  act(() => ref.current?.focus());

  expect(input).toHaveFocus();
  expect(input).toHaveAttribute('aria-expanded', 'false');
});

it('filters registered options and selects the active option with the keyboard', async () => {
  const user = userEvent.setup();
  const onValueChange = vi.fn();

  const { container } = render(
    <Combobox.Root defaultValue={null} onValueChange={onValueChange}>
      <Combobox.Input aria-label="Color" />
      <Combobox.List aria-label="Suggestions">
        <Combobox.Option value="red">Red</Combobox.Option>
        <Combobox.Option value="blue">Blue</Combobox.Option>
      </Combobox.List>
      <Combobox.Empty>No matching colors</Combobox.Empty>
    </Combobox.Root>,
  );

  const input = screen.getByRole('combobox', { name: 'Color' });
  const list = container.querySelector('[role="listbox"]');

  expect(input.getAttribute('aria-controls')).toBe(list?.id);

  await user.type(input, 'bl');

  expect(screen.getByRole('option', { name: 'Blue' })).toBeVisible();
  expect(screen.getByText('Red')).toHaveAttribute('hidden');

  await user.keyboard('{ArrowDown}{Enter}');

  expect(onValueChange).toHaveBeenCalledWith('blue');
  expect(screen.getByText('Blue')).toHaveAttribute('aria-selected', 'true');
});

it('keeps the input query responsive while deferred filtering catches up', async () => {
  const user = userEvent.setup();

  render(
    <Combobox.Root>
      <Combobox.Input aria-label="Color" />
      <Combobox.List aria-label="Suggestions">
        {Array.from({ length: 40 }, (_, index) => (
          <Combobox.Option key={index} value={`color-${index}`}>
            {index === 12 ? 'Blue' : `Color ${index}`}
          </Combobox.Option>
        ))}
      </Combobox.List>
      <Combobox.Empty>No matching colors</Combobox.Empty>
    </Combobox.Root>,
  );

  const input = screen.getByRole('combobox', { name: 'Color' });
  await user.type(input, 'bl');

  expect(input).toHaveValue('bl');
  const list = document.querySelector<HTMLElement>('[role="listbox"]');
  expect(list).not.toBeNull();
  await waitFor(() => expect(screen.getByRole('option', { name: 'Blue' })).toBeVisible());
  expect(list).toHaveAttribute('aria-busy', 'false');
});

it('announces the empty state when filtering finds no options', async () => {
  const user = userEvent.setup();

  render(
    <Combobox.Root>
      <Combobox.Input aria-label="Color" />
      <Combobox.List aria-label="Suggestions">
        <Combobox.Option value="red">Red</Combobox.Option>
      </Combobox.List>
      <Combobox.Empty>No matching colors</Combobox.Empty>
    </Combobox.Root>,
  );

  await user.type(screen.getByRole('combobox', { name: 'Color' }), 'blue');

  expect(screen.getByRole('status')).toHaveTextContent('No matching colors');
  expect(screen.queryByRole('option')).not.toBeInTheDocument();
});

it('keeps controlled selection until the parent rerenders with the new value', async () => {
  const user = userEvent.setup();
  const onValueChange = vi.fn();
  const { rerender } = render(
    <Combobox.Root value="red" onValueChange={onValueChange}>
      <Combobox.Input aria-label="Color" />
      <Combobox.List>
        <Combobox.Option value="red">Red</Combobox.Option>
        <Combobox.Option value="blue">Blue</Combobox.Option>
      </Combobox.List>
      <Combobox.Empty>No matching colors</Combobox.Empty>
    </Combobox.Root>,
  );

  const input = screen.getByRole('combobox', { name: 'Color' });
  const redOption = screen.getByText('Red');
  const blueOption = screen.getByText('Blue');

  await user.click(input);
  await user.keyboard('{ArrowDown}{ArrowDown}{Enter}');

  expect(onValueChange).toHaveBeenCalledWith('blue');
  expect(redOption).toHaveAttribute('aria-selected', 'true');
  expect(blueOption).toHaveAttribute('aria-selected', 'false');

  rerender(
    <Combobox.Root value="blue" onValueChange={onValueChange}>
      <Combobox.Input aria-label="Color" />
      <Combobox.List>
        <Combobox.Option value="red">Red</Combobox.Option>
        <Combobox.Option value="blue">Blue</Combobox.Option>
      </Combobox.List>
      <Combobox.Empty>No matching colors</Combobox.Empty>
    </Combobox.Root>,
  );

  expect(screen.getByText('Blue')).toHaveAttribute('aria-selected', 'true');
});

it('closes the popup with Escape and keeps focus on the input', async () => {
  const user = userEvent.setup();

  render(
    <Combobox.Root>
      <Combobox.Input aria-label="Color" />
      <Combobox.List>
        <Combobox.Option value="red">Red</Combobox.Option>
      </Combobox.List>
      <Combobox.Empty>No matching colors</Combobox.Empty>
    </Combobox.Root>,
  );

  const input = screen.getByRole('combobox', { name: 'Color' });
  await user.click(input);
  await user.keyboard('{ArrowDown}');

  expect(input).toHaveAttribute('aria-expanded', 'true');

  await user.keyboard('{Escape}');

  expect(input).toHaveAttribute('aria-expanded', 'false');
  expect(input).not.toHaveAttribute('aria-activedescendant');
  expect(input).toHaveFocus();
});

it('navigates enabled options and clamps at both keyboard boundaries', async () => {
  const user = userEvent.setup();

  render(
    <Combobox.Root>
      <Combobox.Input aria-label="Color" />
      <Combobox.List>
        <Combobox.Option value="red">Red</Combobox.Option>
        <Combobox.Option value="green" disabled>
          Green
        </Combobox.Option>
        <Combobox.Option value="blue">Blue</Combobox.Option>
      </Combobox.List>
      <Combobox.Empty>No matching colors</Combobox.Empty>
    </Combobox.Root>,
  );

  const input = screen.getByRole('combobox', { name: 'Color' });
  const redOption = screen.getByText('Red');
  const blueOption = screen.getByText('Blue');

  await user.click(input);
  await user.keyboard('{ArrowDown}');
  expect(input).toHaveAttribute('aria-activedescendant', redOption.id);

  await user.keyboard('{ArrowDown}');
  expect(input).toHaveAttribute('aria-activedescendant', blueOption.id);

  await user.keyboard('{ArrowDown}');
  expect(input).toHaveAttribute('aria-activedescendant', blueOption.id);

  await user.keyboard('{End}');
  expect(input).toHaveAttribute('aria-activedescendant', blueOption.id);

  await user.keyboard('{Home}');
  expect(input).toHaveAttribute('aria-activedescendant', redOption.id);

  await user.keyboard('{ArrowUp}');
  expect(input).toHaveAttribute('aria-activedescendant', redOption.id);
  expect(input).toHaveFocus();
});
