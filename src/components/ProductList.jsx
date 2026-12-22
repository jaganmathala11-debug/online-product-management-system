import { CloudOff, PackageOpen, Plus, RotateCcw, SearchX } from 'lucide-react';
import Pagination from './Pagination.jsx';
import ProductCard from './ProductCard.jsx';
import ProductSkeleton from './ProductSkeleton.jsx';
import ProductTable from './ProductTable.jsx';
import { PRODUCTS_PER_PAGE } from '../constants.js';

// Decides what to show: skeletons, an error, an empty state, or the products.
function ProductList({
  products, // products left after searching and filtering
  hasProducts, // false when the whole catalogue is empty
  loading,
  error,
  view,
  page,
  onPageChange,
  onRetry,
  onClearFilters,
  onAddProduct,
  onEdit,
  onDelete,
}) {
  if (loading) return <ProductSkeleton view={view} />;

  const errorMessage = error && (
    <div className="message error" role="alert">
      <CloudOff size={32} aria-hidden="true" />
      <h3>Products could not be loaded</h3>
      <p>{error}</p>
      <button type="button" className="button primary" onClick={onRetry}>
        <RotateCcw size={17} aria-hidden="true" />
        Retry
      </button>
    </div>
  );

  if (!hasProducts) {
    if (errorMessage) return errorMessage;

    return (
      <div className="message">
        <PackageOpen size={32} aria-hidden="true" />
        <h3>Your catalogue is empty</h3>
        <p>Add a product to get started, or use Reset products to bring back the sample catalogue.</p>
        <button type="button" className="button primary" onClick={onAddProduct}>
          <Plus size={17} aria-hidden="true" />
          Add Product
        </button>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <>
        {errorMessage}
        <div className="message">
          <SearchX size={32} aria-hidden="true" />
          <h3>No products found</h3>
          <p>Nothing matches your search and filters. Try a different name or category.</p>
          <button type="button" className="button secondary" onClick={onClearFilters}>
            Clear filters
          </button>
        </div>
      </>
    );
  }

  // Deleting the last item on the last page must not leave the user on an empty page.
  const totalPages = Math.ceil(products.length / PRODUCTS_PER_PAGE);
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const pageProducts = products.slice(start, start + PRODUCTS_PER_PAGE);

  return (
    <>
      {errorMessage}
      {view === 'grid' ? (
        <div className="grid">
          {pageProducts.map((product) => (
            <ProductCard key={product.id} product={product} onEdit={onEdit} onDelete={onDelete} />
          ))}
        </div>
      ) : (
        <ProductTable products={pageProducts} onEdit={onEdit} onDelete={onDelete} />
      )}
      <Pagination page={currentPage} totalPages={totalPages} onPageChange={onPageChange} />
    </>
  );
}

export default ProductList;
