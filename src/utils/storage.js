const STORAGE_KEY = 'product-management-system:products-inr';

// Returns the saved products, or null when nothing usable is saved.
export function loadSavedProducts() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : null;
  } catch {
    return null;
  }
}

// Returns false if the browser refused to save (storage full or blocked).
export function saveProducts(products) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
    return true;
  } catch {
    return false;
  }
}
