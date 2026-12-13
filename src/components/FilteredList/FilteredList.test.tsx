import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FilteredList } from './FilteredList';
import { scenarioCatalog } from './catalog';

afterEach(() => {
  vi.unstubAllGlobals();
});

function stubMatchMedia(matches: boolean) {
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() =>
      Object.assign(new EventTarget(), {
        matches,
        media: '(min-width: 48rem)',
        onchange: null,
      }),
    ),
  );
}

const items = [
  {
    id: 'command-palette-active-filter',
    title: 'Command Palette',
    category: 'Active filter',
    description: 'Narrow a large dataset quickly while the filter is active.',
  },
  {
    id: 'tree-grid-deferred-update',
    title: 'Tree Grid',
    category: 'Deferred update',
    description: 'Keep focus during search while the result update is deferred.',
  },
] as const;

it('keeps the query immediate and defers the visible filtered results', async () => {
  stubMatchMedia(false);
  const user = userEvent.setup();
  render(<FilteredList items={items} />);

  const input = screen.getByRole('searchbox', { name: 'Filter scenarios' });
  await user.type(input, 'tree');

  expect(input).toHaveValue('tree');
  await waitFor(() => expect(screen.getByRole('heading', { name: 'Tree Grid' })).toBeVisible());
  expect(screen.queryByRole('heading', { name: 'Command Palette' })).not.toBeInTheDocument();
  expect(screen.getByRole('list')).toHaveAttribute('aria-busy', 'false');
  expect(screen.getByRole('status')).toHaveTextContent('1 result');
});

it('announces an empty state and switches to the compact layout', async () => {
  stubMatchMedia(false);
  const user = userEvent.setup();
  render(<FilteredList items={items} />);

  await user.type(screen.getByRole('searchbox', { name: 'Filter scenarios' }), 'missing');

  expect(await screen.findByRole('status')).toHaveTextContent('No matching scenarios');
  expect(screen.getByRole('list')).toHaveAttribute('data-layout', 'compact');
  expect(screen.queryByRole('listitem')).not.toBeInTheDocument();
});

it('provides a catalog with more than two hundred curated records', () => {
  expect(scenarioCatalog.length).toBeGreaterThan(200);
});
