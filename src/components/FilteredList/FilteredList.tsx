import { useDeferredValue, useState } from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery';
import type { ScenarioCatalogItem } from './catalog';

interface FilteredListProps {
  items: readonly ScenarioCatalogItem[];
}

function matchesQuery(item: ScenarioCatalogItem, query: string) {
  const normalizedQuery = query.toLowerCase();

  return [item.title, item.category, item.description].some((field) =>
    field.toLowerCase().includes(normalizedQuery),
  );
}

export function FilteredList({ items }: FilteredListProps) {
  const [query, setQuery] = useState('');
  const deferredQuery = useDeferredValue(query);
  const isPending = deferredQuery !== query;
  const filteredItems = items.filter((item) => matchesQuery(item, deferredQuery));
  const isWide = useMediaQuery('(min-width: 48rem)');
  const resultCount = filteredItems.length;
  const statusText = isPending
    ? 'Updating results'
    : resultCount === 0
      ? 'No matching scenarios'
      : `${resultCount} ${resultCount === 1 ? 'result' : 'results'}`;

  return (
    <section aria-labelledby="filtered-list-heading">
      <h2 id="filtered-list-heading">Responsive scenario filtering</h2>
      <p>Search a large scenario catalog. The query stays immediate while filtering is deferred.</p>
      <label>
        Filter scenarios
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      <output aria-live="polite">{statusText}</output>
      <ul
        aria-busy={isPending}
        data-layout={isWide ? 'wide' : 'compact'}
        style={{
          display: 'grid',
          gridTemplateColumns: isWide ? 'repeat(3, minmax(0, 1fr))' : '1fr',
          gap: '1rem',
          listStyle: 'none',
          padding: 0,
        }}
      >
        {filteredItems.map((item) => (
          <li key={item.id}>
            <article>
              <h3>{item.title}</h3>
              <p>{item.category}</p>
              <p>{item.description}</p>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
