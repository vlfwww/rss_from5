import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ModalClose } from './ModalClose';
import { ModalContent } from './ModalContent';
import { ModalRoot } from './ModalRoot';
import { ModalTitle } from './ModalTitle';
import { ModalTrigger } from './ModalTrigger';
import { Modal } from './index';
import { useState } from 'react';

const originalWindowHeight = window.innerHeight;
const originalBodyOverflow = document.body.style.overflow;

afterEach(() => {
  Object.defineProperty(window, 'innerHeight', {
    configurable: true,
    value: originalWindowHeight,
  });
  document.body.style.overflow = originalBodyOverflow;
});

interface ModalExampleProps {
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}

function ModalExample({ defaultOpen, onOpenChange }: ModalExampleProps) {
  return (
    <ModalRoot defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      <ModalTrigger>Open dialog</ModalTrigger>
      <ModalContent>
        <ModalTitle>Example dialog</ModalTitle>
        <button type="button">First action</button>
        <button type="button">Last action</button>
        <ModalClose>Close dialog</ModalClose>
      </ModalContent>
    </ModalRoot>
  );
}

function ProgrammaticModal() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Open from parent
      </button>
      <ModalRoot open={open} onOpenChange={setOpen}>
        <ModalContent>
          <ModalTitle>Parent-opened dialog</ModalTitle>
          <ModalClose>Close dialog</ModalClose>
        </ModalContent>
      </ModalRoot>
    </>
  );
}

it('exposes Modal parts through the compound namespace', () => {
  render(
    <Modal.Root defaultOpen>
      <Modal.Trigger>Open namespaced dialog</Modal.Trigger>
      <Modal.Content>
        <Modal.Title>Namespaced dialog</Modal.Title>
        <Modal.Close>Close namespaced dialog</Modal.Close>
      </Modal.Content>
    </Modal.Root>,
  );

  expect(screen.getByRole('dialog', { name: 'Namespaced dialog' })).toBeInTheDocument();
});

it('portals the dialog, focuses its first control, traps Tab, and restores focus on Escape', async () => {
  const user = userEvent.setup();

  render(<ModalExample />);

  const trigger = screen.getByRole('button', { name: 'Open dialog' });
  await user.click(trigger);

  const dialog = screen.getByRole('dialog', { name: 'Example dialog' });
  const firstAction = screen.getByRole('button', { name: 'First action' });
  const closeButton = screen.getByRole('button', { name: 'Close dialog' });

  expect(dialog.parentElement).toHaveAttribute('data-modal-backdrop', '');
  expect(firstAction).toHaveFocus();

  await user.tab({ shift: true });
  expect(closeButton).toHaveFocus();

  await user.tab();
  expect(firstAction).toHaveFocus();

  await user.keyboard('{Escape}');

  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(trigger).toHaveFocus();
});

it('locks background scroll while open and restores the previous overflow value', async () => {
  const user = userEvent.setup();

  document.body.style.overflow = 'scroll';
  render(<ModalExample />);

  await user.click(screen.getByRole('button', { name: 'Open dialog' }));
  expect(document.body).toHaveStyle({ overflow: 'hidden' });

  await user.click(screen.getByRole('button', { name: 'Close dialog' }));
  expect(document.body).toHaveStyle({ overflow: 'scroll' });
});

it('closes on an outside pointer event and restores focus to the trigger', async () => {
  const user = userEvent.setup();
  const onOpenChange = vi.fn();

  render(<ModalExample onOpenChange={onOpenChange} />);
  const trigger = screen.getByRole('button', { name: 'Open dialog' });
  await user.click(trigger);

  fireEvent.pointerDown(document.body);

  expect(onOpenChange).toHaveBeenCalledWith(false);
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  await waitFor(() => expect(trigger).toHaveFocus());
});

it('restores focus to the previously active element after parent-driven opening', async () => {
  const user = userEvent.setup();

  render(<ProgrammaticModal />);

  const opener = screen.getByRole('button', { name: 'Open from parent' });
  await user.click(opener);
  await user.click(screen.getByRole('button', { name: 'Close dialog' }));

  expect(opener).toHaveFocus();
});

it('keeps focus on the dialog when it has no focusable descendants', async () => {
  const user = userEvent.setup();

  render(
    <ModalRoot defaultOpen>
      <ModalContent>
        <ModalTitle>Text-only dialog</ModalTitle>
        <p>Read-only content</p>
      </ModalContent>
    </ModalRoot>,
  );

  const dialog = screen.getByRole('dialog', { name: 'Text-only dialog' });

  expect(dialog).toHaveFocus();

  await user.tab();

  expect(dialog).toHaveFocus();
});

it('limits oversized content to the available viewport height', () => {
  Object.defineProperty(window, 'innerHeight', { configurable: true, value: 300 });

  render(
    <ModalRoot defaultOpen>
      <ModalContent>
        <ModalTitle>Tall dialog</ModalTitle>
        <p>Long content</p>
      </ModalContent>
    </ModalRoot>,
  );

  const dialog = screen.getByRole('dialog', { name: 'Tall dialog' });
  Object.defineProperty(dialog, 'scrollHeight', { configurable: true, value: 500 });
  fireEvent(window, new Event('resize'));

  expect(dialog).toHaveStyle({ maxHeight: '252px', overflowY: 'auto' });
});
