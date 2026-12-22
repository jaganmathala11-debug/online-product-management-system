import { Pencil, Trash2 } from 'lucide-react';
import ProductImage from './ProductImage.jsx';
import Rating from './Rating.jsx';
import StockBadge from './StockBadge.jsx';
import { formatCategory, formatPrice } from '../utils/productHelpers.js';

function ProductTable({ products, onEdit, onDelete }) {
  return (
    <div className="table-wrapper" tabIndex={0} role="region" aria-label="Products table">
      <table>
        <thead>
          <tr>
            <th scope="col">Product</th>
            <th scope="col">Category</th>
            <th scope="col" className="number">Price</th>
            <th scope="col">Rating</th>
            <th scope="col" className="number">Stock</th>
            <th scope="col">Status</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr key={product.id}>
              <td>
                <div className="table-product">
                  <span className="table-image">
                    <ProductImage src={product.thumbnail} alt={product.title} />
                  </span>
                  <span className="table-product-text">
                    <strong>{product.title}</strong>
                    <span title={product.description}>{product.description}</span>
                  </span>
                </div>
              </td>
              <td className="nowrap">{formatCategory(product.category)}</td>
              <td className="number">{formatPrice(product.price)}</td>
              <td className="nowrap">
                <Rating value={product.rating} />
              </td>
              <td className="number">{product.stock}</td>
              <td>
                <StockBadge stock={product.stock} />
              </td>
              <td>
                <div className="table-actions">
                  <button
                    type="button"
                    className="icon-button"
                    onClick={() => onEdit(product)}
                    aria-label={`Edit ${product.title}`}
                    title="Edit"
                  >
                    <Pencil size={17} />
                  </button>
                  <button
                    type="button"
                    className="icon-button danger"
                    onClick={() => onDelete(product)}
                    aria-label={`Delete ${product.title}`}
                    title="Delete"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductTable;
