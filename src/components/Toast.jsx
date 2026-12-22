import { useEffect } from 'react';
import { CircleCheck, TriangleAlert, X } from 'lucide-react';

const VISIBLE_TIME = 4000;

function Toast({ toast, onClose }) {
  // Restart the timer whenever a new toast arrives.
  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(onClose, VISIBLE_TIME);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  const Icon = toast?.type === 'error' ? TriangleAlert : CircleCheck;

  return (
    <div className="toast-area" role="status">
      {toast && (
        <div className={`toast ${toast.type}`} key={toast.id}>
          <Icon size={20} aria-hidden="true" />
          <span>{toast.message}</span>
          <button type="button" onClick={onClose} aria-label="Dismiss message">
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  );
}

export default Toast;
