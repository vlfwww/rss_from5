import { Modal } from '../components/Modal';
import { SessionInformation } from './SessionInformation';
import { SessionOptions } from './SessionOptions';

export function ModalShowcase() {
  return (
    <section className="showcase__section" aria-labelledby="modal-showcase-heading">
      <h2 id="modal-showcase-heading">Modal dialog</h2>
      <p>Open the session parameters and explore the dialog with the keyboard.</p>
      <Modal.Root>
        <Modal.Trigger className="modal__trigger">Open long dialog</Modal.Trigger>
        <Modal.Content className="modal__content">
          <Modal.Title className="modal__title">Session terms and parameters</Modal.Title>
          <SessionInformation />
          <SessionOptions />
          <Modal.Close className="modal__close">Close</Modal.Close>
        </Modal.Content>
      </Modal.Root>
    </section>
  );
}
