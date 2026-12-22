import { useState } from 'react';
import ConfirmActions from './ConfirmActions.jsx';
import Modal from './Modal.jsx';
import ProductImage from './ProductImage.jsx';
import { formatPrice } from '../utils/productHelpers.js';

function DeleteModal({ product, onConfirm, onClose }) {
  const [busy, setBusy] = useState(false);

  return (
    <Modal title="Delete this product?" onClose={onClose} busy={busy}>
      <div className="modal-body">
        <div className="delete-product">
          <span className="table-image">
            <ProductImage src={product.thumbnail} alt={product.title} />
          </span>
          <span>
            <strong>{product.title}</strong>
            <span>
              {formatPrice(product.price)}, {product.stock} available
            </span>
          </span>
        </div>
        <p>It will be removed from your product list. This can’t be undone.</p>
      </div>
      <ConfirmActions
        confirmLabel="Delete product"
        busyLabel="Deleting…"
        busy={busy}
        setBusy={setBusy}
        onConfirm={() => onConfirm(product)}
        onCancel={onClose}
      />
    </Modal>
  );
}

export default DeleteModal;
