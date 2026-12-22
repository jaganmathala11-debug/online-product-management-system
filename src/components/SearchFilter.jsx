import { LayoutGrid, Table2 } from 'lucide-react';
import { formatCategory } from '../utils/productHelpers.js';

function SearchFilter({
  categories,
  category,
  onCategoryChange,
  sortBy,
  onSortChange,
  view,
  onViewChange,
  filtersActive,
  onClearFilters,
}) {
  return (
    <div className="filters">
      <label className="filter">
        <span>Category</span>
        <select value={category} onChange={(event) => onCategoryChange(event.target.value)}>
          <option value="all">All categories</option>
          {categories.map((item) => (
            <option key={item} value={item}>
              {formatCategory(item)}
            </option>
          ))}
        </select>
      </label>

      <label className="filter">
        <span>Sort by</span>
        <select value={sortBy} onChange={(event) => onSortChange(event.target.value)}>
          <option value="default">Default order</option>
          <option value="name-asc">Name: A to Z</option>
          <option value="name-desc">Name: Z to A</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
        </select>
      </label>

      {filtersActive && (
        <button type="button" className="button text" onClick={onClearFilters}>
          Clear filters
        </button>
      )}

      <div className="view-switch" role="group" aria-label="Product view">
        <button
          type="button"
          className={view === 'grid' ? 'active' : ''}
          aria-pressed={view === 'grid'}
          onClick={() => onViewChange('grid')}
        >
          <LayoutGrid size={17} aria-hidden="true" />
          Grid
        </button>
        <button
          type="button"
          className={view === 'table' ? 'active' : ''}
          aria-pressed={view === 'table'}
          onClick={() => onViewChange('table')}
        >
          <Table2 size={17} aria-hidden="true" />
          Table
        </button>
      </div>
    </div>
  );
}

export default SearchFilter;
