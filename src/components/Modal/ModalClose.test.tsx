import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ModalClose } from './ModalClose';
import { ModalRoot } from './ModalRoot';

it('requests closing through the root context', async () => {
  const user = userEvent.setup();
  const onOpenChange = vi.fn();

  render(
    <ModalRoot open onOpenChange={onOpenChange}>
      <ModalClose>Close dialog</ModalClose>
    </ModalRoot>,
  );

  await user.click(screen.getByRole('button', { name: 'Close dialog' }));

  expect(onOpenChange).toHaveBeenCalledWith(false);
  expect(screen.getByRole('button', { name: 'Close dialog' })).toHaveAttribute('type', 'button');
});
