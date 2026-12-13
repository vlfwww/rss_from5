import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ModalRoot } from './ModalRoot';
import { ModalTrigger } from './ModalTrigger';

it('opens an uncontrolled modal and associates the trigger with its dialog id', async () => {
  const user = userEvent.setup();
  const onOpenChange = vi.fn();

  render(
    <ModalRoot defaultOpen={false} onOpenChange={onOpenChange}>
      <ModalTrigger>Open dialog</ModalTrigger>
    </ModalRoot>,
  );

  const trigger = screen.getByRole('button', { name: 'Open dialog' });

  expect(trigger).toHaveAttribute('aria-haspopup', 'dialog');
  expect(trigger).toHaveAttribute('aria-expanded', 'false');
  expect(trigger).toHaveAttribute('aria-controls');

  await user.click(trigger);

  expect(onOpenChange).toHaveBeenCalledWith(true);
  expect(trigger).toHaveAttribute('aria-expanded', 'true');
});

it('requests controlled open changes without taking ownership of the state', async () => {
  const user = userEvent.setup();
  const onOpenChange = vi.fn();
  const view = render(
    <ModalRoot open={false} onOpenChange={onOpenChange}>
      <ModalTrigger>Open dialog</ModalTrigger>
    </ModalRoot>,
  );

  const trigger = screen.getByRole('button', { name: 'Open dialog' });

  await user.click(trigger);

  expect(onOpenChange).toHaveBeenCalledWith(true);
  expect(trigger).toHaveAttribute('aria-expanded', 'false');

  view.rerender(
    <ModalRoot open onOpenChange={onOpenChange}>
      <ModalTrigger>Open dialog</ModalTrigger>
    </ModalRoot>,
  );

  expect(trigger).toHaveAttribute('aria-expanded', 'true');
});
