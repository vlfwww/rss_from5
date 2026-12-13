export interface ScenarioCatalogItem {
  id: string;
  title: string;
  category: string;
  description: string;
}

const scenarios = [
  { id: 'command-palette', title: 'Command Palette' },
  { id: 'multi-select-filter-chips', title: 'Multi-select Filter Chips' },
  { id: 'date-range-picker', title: 'Date Range Picker' },
  { id: 'tree-grid', title: 'Tree Grid' },
  { id: 'toast-queue', title: 'Toast Queue' },
  { id: 'split-pane-inspector', title: 'Split-pane Inspector' },
  { id: 'breadcrumb-overflow', title: 'Breadcrumb Overflow' },
  { id: 'virtualized-table', title: 'Virtualized Table' },
] as const;

const states = [
  { id: 'active-filter', label: 'Active filter', description: 'the filter is active' },
  {
    id: 'keyboard-navigation',
    label: 'Keyboard navigation',
    description: 'keyboard navigation is in progress',
  },
  {
    id: 'deferred-update',
    label: 'Deferred update',
    description: 'the result update is deferred',
  },
  { id: 'empty-state', label: 'Empty state', description: 'no matching result is available' },
  {
    id: 'error-recovery',
    label: 'Error recovery',
    description: 'the interface is recovering from an error',
  },
  {
    id: 'selection-sync',
    label: 'Selection sync',
    description: 'selection is synchronized with the parent',
  },
  {
    id: 'responsive-collapse',
    label: 'Responsive collapse',
    description: 'the layout collapses to a narrow viewport',
  },
] as const;

const tasks = [
  { id: 'narrow-dataset', label: 'Narrow a large dataset quickly' },
  { id: 'keep-focus', label: 'Keep focus during search' },
  { id: 'restore-selection', label: 'Restore a prior selection' },
  { id: 'adapt-columns', label: 'Adapt columns to the viewport' },
  { id: 'announce-results', label: 'Announce result count changes' },
] as const;

export const scenarioCatalog: ScenarioCatalogItem[] = scenarios.flatMap((scenario, scenarioIndex) =>
  states.flatMap((state, stateIndex) =>
    tasks.flatMap((task, taskIndex) => {
      const omittedTaskIndex = (scenarioIndex + stateIndex) % tasks.length;
      if (taskIndex === omittedTaskIndex) {
        return [];
      }

      return [
        {
          id: `${scenario.id}-${state.id}-${task.id}`,
          title: scenario.title,
          category: state.label,
          description: `${task.label} in ${scenario.title} while ${state.description}.`,
        },
      ];
    }),
  ),
);
