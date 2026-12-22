import { CircleCheck, Package, PackageX, RotateCcw, TriangleAlert } from 'lucide-react';
import { STUDENT } from '../constants.js';

const STOCK_LINKS = [
  { id: 'all', label: 'All products', icon: Package },
  { id: 'in', label: 'In stock', icon: CircleCheck },
  { id: 'low', label: 'Low stock', icon: TriangleAlert },
  { id: 'out', label: 'Out of stock', icon: PackageX },
];

function Sidebar({ open, counts, stockFilter, onStockFilterChange, onReset, canReset, onClose }) {
  return (
    <>
      {/* Dark layer behind the sidebar, visible on phones only */}
      {open && <div className="sidebar-backdrop" onClick={onClose} />}

      <aside className={`sidebar ${open ? 'open' : 'collapsed'}`}>
        <nav aria-label="Inventory">
          <p className="sidebar-heading">Inventory</p>
          {STOCK_LINKS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              className={`sidebar-link ${stockFilter === id ? 'active' : ''}`}
              onClick={() => onStockFilterChange(id)}
              aria-current={stockFilter === id ? 'page' : undefined}
              aria-label={`${label}, ${counts[id]}`}
              title={label}
            >
              <Icon size={19} aria-hidden="true" />
              <span className="sidebar-label">{label}</span>
              <span className="sidebar-count">{counts[id]}</span>
            </button>
          ))}

          <p className="sidebar-heading">Data</p>
          <button
            type="button"
            className="sidebar-link"
            onClick={onReset}
            disabled={!canReset}
            aria-label="Reset products"
            title="Reset products"
          >
            <RotateCcw size={19} aria-hidden="true" />
            <span className="sidebar-label">Reset products</span>
          </button>
        </nav>

        <div className="sidebar-footer">
          <span>Developed by</span>
          <strong>{STUDENT.name}</strong>
          <span>Roll No. {STUDENT.rollNo}</span>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
