import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

// Shared modal frame. The browser's <dialog> element keeps keyboard focus inside
// the modal and returns it to the previous button when the modal closes.
function Modal({ title, onClose, busy, size = 'small', children }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  function handleKeyDown(event) {
    if (event.key !== 'Escape') return;
    event.preventDefault();
    if (!busy) onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      className={`modal ${size}`}
      aria-labelledby="modal-title"
      onKeyDown={handleKeyDown}
    >
      <div className="modal-header">
        <h2 id="modal-title">{title}</h2>
        <button type="button" className="icon-button" onClick={onClose} disabled={busy} aria-label="Close">
          <X size={20} />
        </button>
      </div>
      {children}
    </dialog>
  );
}

export default Modal;
