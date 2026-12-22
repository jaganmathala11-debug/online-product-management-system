import { getStockStatus, STOCK_LABELS } from '../utils/productHelpers.js';

function StockBadge({ stock }) {
  const status = getStockStatus(stock);
  return <span className={`badge ${status}`}>{STOCK_LABELS[status]}</span>;
}

export default StockBadge;
