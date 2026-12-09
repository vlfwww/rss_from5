import { render, screen } from '@testing-library/react';
import { ModalRoot } from './ModalRoot';
import { ModalTitle } from './ModalTitle';

it('renders an h2 by default and gives the title a generated id', () => {
  render(
    <ModalRoot open={false} onOpenChange={() => {}}>
      <ModalTitle>Dialog title</ModalTitle>
    </ModalRoot>,
  );

  const title = screen.getByRole('heading', { name: 'Dialog title', level: 2 });

  expect(title).toHaveAttribute('id');
});

it('supports a heading level chosen by the consumer', () => {
  render(
    <ModalRoot open={false} onOpenChange={() => {}}>
      <ModalTitle as="h4">Dialog title</ModalTitle>
    </ModalRoot>,
  );

  expect(screen.getByRole('heading', { name: 'Dialog title', level: 4 })).toBeInTheDocument();
});
