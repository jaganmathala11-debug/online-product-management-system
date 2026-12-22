import { LOW_STOCK_LIMIT } from '../constants.js';

// Indian format: 1234567 -> ₹12,34,567. Paise are shown only when there are some.
const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  trailingZeroDisplay: 'stripIfInteger',
});

export function formatPrice(value) {
  return currency.format(value);
}

// "mens-shirts" -> "Mens Shirts"
export function formatCategory(category) {
  return category
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

// "Mens Shirts" -> "mens-shirts" (the format DummyJSON uses)
export function toCategorySlug(text) {
  return text.trim().toLowerCase().replace(/\s+/g, '-');
}

// Returns 'out', 'low' or 'in'.
export function getStockStatus(stock) {
  if (stock === 0) return 'out';
  if (stock <= LOW_STOCK_LIMIT) return 'low';
  return 'in';
}

export const STOCK_LABELS = {
  in: 'In stock',
  low: 'Low stock',
  out: 'Out of stock',
};

export function countByStock(products) {
  const counts = { all: products.length, in: 0, low: 0, out: 0 };
  products.forEach((product) => {
    counts[getStockStatus(product.stock)] += 1;
  });
  return counts;
}

// Applies search, category filter, stock filter and sorting, in that order.
export function getVisibleProducts(products, { search, category, stockFilter, sortBy }) {
  const term = search.trim().toLowerCase();

  const matches = products.filter((product) => {
    const matchesSearch = product.title.toLowerCase().includes(term);
    const matchesCategory = category === 'all' || product.category === category;
    const matchesStock = stockFilter === 'all' || getStockStatus(product.stock) === stockFilter;
    return matchesSearch && matchesCategory && matchesStock;
  });

  switch (sortBy) {
    case 'name-asc':
      return matches.sort((a, b) => a.title.localeCompare(b.title));
    case 'name-desc':
      return matches.sort((a, b) => b.title.localeCompare(a.title));
    case 'price-asc':
      return matches.sort((a, b) => a.price - b.price);
    case 'price-desc':
      return matches.sort((a, b) => b.price - a.price);
    default:
      return matches;
  }
}
