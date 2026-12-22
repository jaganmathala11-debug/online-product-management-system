// Grey placeholder shapes shown while products are loading.
function ProductSkeleton({ view }) {
  const items = Array.from({ length: 8 }, (_, index) => index);

  return (
    <div className={view === 'grid' ? 'grid' : 'skeleton-rows'} role="status" aria-label="Loading products">
      {items.map((item) =>
        view === 'grid' ? (
          <div className="card" key={item}>
            <div className="skeleton skeleton-image" />
            <div className="card-body">
              <div className="skeleton skeleton-line short" />
              <div className="skeleton skeleton-line" />
              <div className="skeleton skeleton-line" />
              <div className="skeleton skeleton-line short" />
            </div>
          </div>
        ) : (
          <div className="skeleton skeleton-row" key={item} />
        )
      )}
    </div>
  );
}

export default ProductSkeleton;
