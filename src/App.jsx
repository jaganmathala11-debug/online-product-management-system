import { useCallback, useEffect, useReducer, useState } from 'react';
import DashboardStats from './components/DashboardStats.jsx';
import DeleteModal from './components/DeleteModal.jsx';
import Navbar from './components/Navbar.jsx';
import ProductForm from './components/ProductForm.jsx';
import ProductList from './components/ProductList.jsx';
import ResetModal from './components/ResetModal.jsx';
import SearchFilter from './components/SearchFilter.jsx';
import Sidebar from './components/Sidebar.jsx';
import Toast from './components/Toast.jsx';
import { STUDENT } from './constants.js';
import { ACTIONS, initialState, productReducer } from './reducers/productReducer.js';
import { addProduct, deleteProduct, fetchProducts, updateProduct } from './services/productApi.js';
import { countByStock, getVisibleProducts } from './utils/productHelpers.js';
import { loadSavedProducts, saveProducts } from './utils/storage.js';

const PHONE_WIDTH = 760;
const DESKTOP_WIDTH = 1100;

function App() {
  // Product data and everything that changes it
  const [state, dispatch] = useReducer(productReducer, initialState);
  const { products, loading, loaded, error } = state;

  // Search, filters and layout
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [stockFilter, setStockFilter] = useState('all');
  const [sortBy, setSortBy] = useState('default');
  const [view, setView] = useState('grid');
  const [page, setPage] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(() => window.innerWidth >= DESKTOP_WIDTH);

  // Which modal is open: null, or { type: 'add' | 'edit' | 'delete' | 'reset', product }
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState(null);

  const closeToast = useCallback(() => setToast(null), []);

  function showToast(message, type = 'success') {
    setToast({ id: Date.now(), message, type });
  }

  // First visit or retry: load products from the API.
  async function loadFromApi(signal) {
    dispatch({ type: ACTIONS.SET_LOADING, payload: true });
    try {
      const items = await fetchProducts(signal);
      dispatch({ type: ACTIONS.FETCH_PRODUCTS, payload: items });
    } catch (problem) {
      if (problem.name === 'AbortError') return;
      dispatch({ type: ACTIONS.SET_ERROR, payload: problem.message });
    }
  }

  // On mount, use the saved products if there are any. Otherwise call the API.
  useEffect(() => {
    const savedProducts = loadSavedProducts();
    if (savedProducts) {
      dispatch({ type: ACTIONS.FETCH_PRODUCTS, payload: savedProducts });
      return undefined;
    }

    const controller = new AbortController();
    loadFromApi(controller.signal);
    return () => controller.abort();
  }, []);

  // Copy the products to Local Storage every time they change.
  useEffect(() => {
    if (!loaded) return;
    if (!saveProducts(products)) {
      showToast('Your browser could not save the changes. They will be lost on refresh.', 'error');
    }
  }, [products, loaded]);

  // A new search or filter always starts from the first page.
  useEffect(() => {
    setPage(1);
  }, [search, category, stockFilter, sortBy]);

  // These throw on failure. The open modal catches the error and displays it.
  async function handleAdd(values) {
    const newProduct = await addProduct(values);
    dispatch({ type: ACTIONS.ADD_PRODUCT, payload: newProduct });
    clearFilters();
    setSortBy('default');
    setPage(1); // the new product is first in the list, so make sure it can be seen
    setModal(null);
    showToast(`${newProduct.title} was added`);
  }

  async function handleUpdate(values) {
    const updatedProduct = await updateProduct(modal.product, values);
    dispatch({ type: ACTIONS.UPDATE_PRODUCT, payload: updatedProduct });
    setModal(null);
    showToast(`${updatedProduct.title} was updated`);
  }

  async function handleDelete(product) {
    const deletedId = await deleteProduct(product);
    dispatch({ type: ACTIONS.DELETE_PRODUCT, payload: deletedId });
    setModal(null);
    showToast(`${product.title} was deleted`);
  }

  async function handleReset() {
    const items = await fetchProducts();
    dispatch({ type: ACTIONS.FETCH_PRODUCTS, payload: items });
    clearFilters();
    setModal(null);
    showToast('The original products are back');
  }

  function clearFilters() {
    setSearch('');
    setCategory('all');
    setStockFilter('all');
  }

  function handleStockFilterChange(value) {
    setStockFilter(value);
    if (window.innerWidth <= PHONE_WIDTH) setSidebarOpen(false);
  }

  function openReset() {
    if (window.innerWidth <= PHONE_WIDTH) setSidebarOpen(false);
    setModal({ type: 'reset' });
  }

  function changePage(newPage) {
    setPage(newPage);
    document.getElementById('products-heading').scrollIntoView({ block: 'start' });
  }

  const categories = [...new Set(products.map((product) => product.category))].sort();
  // The selected category disappears when its last product is deleted or moved.
  const activeCategory = categories.includes(category) ? category : 'all';
  const visibleProducts = getVisibleProducts(products, {
    search,
    category: activeCategory,
    stockFilter,
    sortBy,
  });
  const filtersActive = search.trim() !== '' || activeCategory !== 'all' || stockFilter !== 'all';
  const canEdit = loaded && !loading;

  return (
    <div className="app">
      <Navbar
        search={search}
        onSearchChange={setSearch}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        sidebarOpen={sidebarOpen}
        onAddProduct={() => setModal({ type: 'add' })}
        canAdd={canEdit}
      />

      <div className="layout">
        <Sidebar
          open={sidebarOpen}
          counts={countByStock(products)}
          stockFilter={stockFilter}
          onStockFilterChange={handleStockFilterChange}
          onReset={openReset}
          canReset={canEdit}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="content">
          <DashboardStats products={products} loading={loading} loaded={loaded} />

          <section aria-labelledby="products-heading">
            <div className="products-toolbar">
              <div>
                <h2 id="products-heading">Products</h2>
                <p className="result-count" aria-live="polite">
                  {loading
                    ? 'Loading products…'
                    : products.length > 0 && `Showing ${visibleProducts.length} of ${products.length}`}
                </p>
              </div>
              <SearchFilter
                categories={categories}
                category={activeCategory}
                onCategoryChange={setCategory}
                sortBy={sortBy}
                onSortChange={setSortBy}
                view={view}
                onViewChange={setView}
                filtersActive={filtersActive}
                onClearFilters={clearFilters}
              />
            </div>

            <ProductList
              products={visibleProducts}
              hasProducts={products.length > 0}
              loading={loading}
              error={error}
              view={view}
              page={page}
              onPageChange={changePage}
              onRetry={() => loadFromApi()}
              onClearFilters={clearFilters}
              onAddProduct={() => setModal({ type: 'add' })}
              onEdit={(product) => setModal({ type: 'edit', product })}
              onDelete={(product) => setModal({ type: 'delete', product })}
            />
          </section>

          <footer className="footer">
            Developed by <strong>{STUDENT.name}</strong>, Roll No. <strong>{STUDENT.rollNo}</strong>
          </footer>
        </main>
      </div>

      {modal?.type === 'add' && (
        <ProductForm categories={categories} onSave={handleAdd} onClose={() => setModal(null)} />
      )}
      {modal?.type === 'edit' && (
        <ProductForm
          product={modal.product}
          categories={categories}
          onSave={handleUpdate}
          onClose={() => setModal(null)}
        />
      )}
      {modal?.type === 'delete' && (
        <DeleteModal product={modal.product} onConfirm={handleDelete} onClose={() => setModal(null)} />
      )}
      {modal?.type === 'reset' && (
        <ResetModal onConfirm={handleReset} onClose={() => setModal(null)} />
      )}

      <Toast toast={toast} onClose={closeToast} />
    </div>
  );
}

export default App;
