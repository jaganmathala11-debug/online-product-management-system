import { Boxes, Menu, Plus, Search, X } from 'lucide-react';
import { APP_NAME, STUDENT } from '../constants.js';

function Navbar({ search, onSearchChange, onToggleSidebar, sidebarOpen, onAddProduct, canAdd }) {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <button
          type="button"
          className="icon-button"
          onClick={onToggleSidebar}
          aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
          aria-expanded={sidebarOpen}
        >
          <Menu size={20} />
        </button>
        <span className="brand-mark" aria-hidden="true">
          <Boxes size={20} />
        </span>
        <h1 className="brand-name">{APP_NAME}</h1>
      </div>

      <div className="search-box">
        <Search size={18} aria-hidden="true" />
        <input
          type="text"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search products"
          aria-label="Search products by name"
        />
        {search && (
          <button type="button" onClick={() => onSearchChange('')} aria-label="Clear search">
            <X size={16} />
          </button>
        )}
      </div>

      <div className="navbar-actions">
        <button type="button" className="button primary" onClick={onAddProduct} disabled={!canAdd}>
          <Plus size={18} aria-hidden="true" />
          Add Product
        </button>
        <div className="student">
          <span className="student-avatar" aria-hidden="true">
            {STUDENT.initials}
          </span>
          <span className="student-text">
            <strong>{STUDENT.name}</strong>
            <span>{STUDENT.rollNo}</span>
          </span>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
