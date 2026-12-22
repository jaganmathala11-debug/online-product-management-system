import { useState } from 'react';
import { Image } from 'lucide-react';

// Shows a placeholder icon when a product has no image or the link is broken.
function ProductImage({ src, alt }) {
  const [brokenSrc, setBrokenSrc] = useState(null);

  if (!src || src === brokenSrc) {
    return (
      <span className="image-placeholder" role="img" aria-label={`No image for ${alt}`}>
        <Image size={28} aria-hidden="true" />
      </span>
    );
  }

  return <img src={src} alt={alt} loading="lazy" onError={() => setBrokenSrc(src)} />;
}

export default ProductImage;
