import { useState, useEffect } from "react";

const slug = (name = "") =>
  name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function ProductImage({ product: item, className = "" }) {
  const [step, setStep] = useState(0);

  const product = item || {};

  useEffect(() => {
    setStep(0);
  }, [product.id]);

  const sources = [
    `${import.meta.env.BASE_URL}products/${slug(product.name)}.jpg`,
    product.image,
    product.keyword &&
      `https://loremflickr.com/500/500/${product.keyword}?lock=${product.id}`,
  ].filter(Boolean);

  if (step >= sources.length) {
    return (
      <div
        className={`emoji-tile ${className}`}
        role="img"
        aria-label={product.name || "Product"}
      >
        <span>{product.emoji || "🛍️"}</span>
      </div>
    );
  }

  return (
    <img
      key={sources[step]}
      className={className}
      src={sources[step]}
      alt={product.name || "Product"}
      loading="lazy"
      onError={() => setStep((prev) => prev + 1)}
    />
  );
}

export default ProductImage;