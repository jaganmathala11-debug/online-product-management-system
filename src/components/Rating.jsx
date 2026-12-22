import { Star } from 'lucide-react';

function Rating({ value }) {
  if (!value) return <span className="rating none">Not rated</span>;

  return (
    <span className="rating" aria-label={`Rated ${value} out of 5`}>
      <Star size={15} aria-hidden="true" />
      {value.toFixed(1)}
    </span>
  );
}

export default Rating;
