import { useState } from 'react';

// Cancel and confirm buttons that also handle the "please wait" and error states.
function ConfirmActions({ confirmLabel, busyLabel, busy, setBusy, onConfirm, onCancel }) {
  const [error, setError] = useState('');

  async function handleConfirm() {
    setBusy(true);
    setError('');
    try {
      await onConfirm();
    } catch (problem) {
      setError(problem.message);
      setBusy(false);
    }
  }

  return (
    <>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <div className="modal-actions">
        <button type="button" className="button secondary" onClick={onCancel} disabled={busy}>
          Cancel
        </button>
        <button type="button" className="button danger" onClick={handleConfirm} disabled={busy}>
          {busy ? busyLabel : confirmLabel}
        </button>
      </div>
    </>
  );
}

export default ConfirmActions;
