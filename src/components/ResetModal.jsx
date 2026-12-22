import { useState } from 'react';
import ConfirmActions from './ConfirmActions.jsx';
import Modal from './Modal.jsx';

function ResetModal({ onConfirm, onClose }) {
  const [busy, setBusy] = useState(false);

  return (
    <Modal title="Reset all products?" onClose={onClose} busy={busy}>
      <div className="modal-body">
        <p>
          This loads the original products from the API again. Every product you added, edited or
          deleted will go back to how it was.
        </p>
      </div>
      <ConfirmActions
        confirmLabel="Reset products"
        busyLabel="Resetting…"
        busy={busy}
        setBusy={setBusy}
        onConfirm={onConfirm}
        onCancel={onClose}
      />
    </Modal>
  );
}

export default ResetModal;
