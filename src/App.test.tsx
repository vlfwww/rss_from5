import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';

beforeEach(() => {
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() =>
      Object.assign(new EventTarget(), {
        matches: false,
        media: '(min-width: 48rem)',
        onchange: null,
      }),
    ),
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

it('renders the page overview and modal showcase trigger', () => {
  render(<App />);

  expect(
    screen.getByRole('heading', { name: 'UI Patterns & Advanced Hooks Showcase' }),
  ).toBeInTheDocument();
  expect(screen.getByText(/responsive filtering over large datasets/iu)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Открыть длинный диалог' })).toBeInTheDocument();
});

it('shows the first Accordion topic and allows comparing multiple topics', async () => {
  const user = userEvent.setup();
  render(<App />);

  const composition = screen.getByRole('button', {
    name: 'Compound Composition & Shared Context',
  });
  const accessibility = screen.getByRole('button', {
    name: 'ARIA Semantics & Keyboard-First Navigation',
  });

  expect(composition).toHaveAttribute('aria-expanded', 'true');
  expect(accessibility).toHaveAttribute('aria-expanded', 'false');

  await user.click(accessibility);

  expect(composition).toHaveAttribute('aria-expanded', 'true');
  expect(accessibility).toHaveAttribute('aria-expanded', 'true');
});

it('updates the parent-controlled color preview after keyboard selection', async () => {
  const user = userEvent.setup();
  render(<App />);

  const input = screen.getByRole('combobox', { name: 'Search colors' });

  const colorSection = screen.getByRole('region', {
    name: 'Keyboard-first color selection',
  });
  const colorOutput = within(colorSection).getByRole('status');
  expect(colorOutput).toHaveTextContent('Selected color: Ocean Blue');
  expect(colorOutput.querySelector('span')).toHaveStyle({ backgroundColor: '#2563eb' });

  await user.type(input, 'cor');
  expect(await screen.findByRole('option', { name: 'Coral' })).toBeVisible();
  await user.keyboard('{ArrowDown}{Enter}');

  expect(input).toHaveValue('cor');
  expect(await screen.findByText('Selected color: Coral')).toBeInTheDocument();
  expect(colorOutput.querySelector('span')).toHaveStyle({ backgroundColor: '#f97360' });
});

it('links the Combobox input to its generated label and description IDs', () => {
  render(<App />);

  const input = screen.getByRole('combobox', { name: 'Search colors' });
  const label = screen.getByText('Search colors');
  const description = screen.getByText(
    'Search the palette and use the arrow keys to select a color.',
  );

  expect(label).toHaveAttribute('for', input.id);
  expect(input).toHaveAttribute('aria-labelledby', label.id);
  expect(input).toHaveAttribute('aria-describedby', description.id);
});

it('renders the standalone responsive scenario list', async () => {
  const user = userEvent.setup();
  render(<App />);

  const listSection = screen.getByRole('region', {
    name: 'Responsive scenario filtering',
  });
  const input = within(listSection).getByRole('searchbox', { name: 'Filter scenarios' });

  await user.type(input, 'command palette');

  expect(input).toHaveValue('command palette');
  expect(await within(listSection).findAllByText('Command Palette')).not.toHaveLength(0);
  expect(within(listSection).getByRole('list')).toHaveAttribute('data-layout', 'compact');
});
