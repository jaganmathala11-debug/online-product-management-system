import { IndianRupee, Layers, Package, TriangleAlert } from 'lucide-react';
import { LOW_STOCK_LIMIT } from '../constants.js';
import { countByStock, formatPrice } from '../utils/productHelpers.js';

function DashboardStats({ products, loading, loaded }) {
  const counts = countByStock(products);
  const categoryCount = new Set(products.map((product) => product.category)).size;
  const totalUnits = products.reduce((sum, product) => sum + product.stock, 0);
  const inventoryValue = products.reduce((sum, product) => sum + product.price * product.stock, 0);

  const stats = [
    {
      label: 'Total products',
      value: counts.all.toLocaleString('en-IN'),
      note: `${totalUnits.toLocaleString('en-IN')} units in stock`,
      icon: Package,
    },
    {
      label: 'Total categories',
      value: categoryCount,
      note: 'With at least one product',
      icon: Layers,
    },
    {
      label: 'Inventory value',
      value: formatPrice(inventoryValue),
      note: 'Price × stock',
      icon: IndianRupee,
    },
    {
      label: 'Low-stock products',
      value: counts.low,
      note: `${LOW_STOCK_LIMIT} or fewer left, plus ${counts.out} sold out`,
      icon: TriangleAlert,
      warning: counts.low > 0,
    },
  ];

  return (
    <section className="stats" aria-label="Inventory summary">
      {stats.map(({ label, value, note, icon: Icon, warning }) => (
        <div className="stat" key={label}>
          <span className={`stat-icon ${warning ? 'warning' : ''}`} aria-hidden="true">
            <Icon size={20} />
          </span>
          <div className="stat-text">
            <span className="stat-label">{label}</span>
            {loading ? (
              <span className="skeleton stat-skeleton" />
            ) : (
              <>
                {/* A dash, not 0, when the products could not be loaded */}
                <strong className="stat-value">{loaded ? value : '–'}</strong>
                <span className="stat-note">{loaded ? note : 'Not available'}</span>
              </>
            )}
          </div>
        </div>
      ))}
    </section>
  );
}

export default DashboardStats;
