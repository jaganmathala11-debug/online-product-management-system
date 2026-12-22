import { Pencil, Trash2 } from 'lucide-react';
import ProductImage from './ProductImage.jsx';
import Rating from './Rating.jsx';
import StockBadge from './StockBadge.jsx';
import { formatCategory, formatPrice } from '../utils/productHelpers.js';

function ProductCard({ product, onEdit, onDelete }) {
  return (
    <article className="card">
      <div className="card-image">
        <ProductImage src={product.thumbnail} alt={product.title} />
        <StockBadge stock={product.stock} />
      </div>

      <div className="card-body">
        <div className="card-meta">
          <span className="card-category">{formatCategory(product.category)}</span>
          <Rating value={product.rating} />
        </div>
        <h3 className="card-title" title={product.title}>
          {product.title}
        </h3>
        <p className="card-description">{product.description}</p>
        <div className="card-numbers">
          <strong className="card-price">{formatPrice(product.price)}</strong>
          <span>{product.stock} available</span>
        </div>
      </div>

      <div className="card-actions">
        <button
          type="button"
          className="button secondary"
          onClick={() => onEdit(product)}
          aria-label={`Edit ${product.title}`}
        >
          <Pencil size={16} aria-hidden="true" />
          Edit
        </button>
        <button
          type="button"
          className="button danger-quiet"
          onClick={() => onDelete(product)}
          aria-label={`Delete ${product.title}`}
        >
          <Trash2 size={16} aria-hidden="true" />
          Delete
        </button>
      </div>
    </article>
  );
}

export default ProductCard;
