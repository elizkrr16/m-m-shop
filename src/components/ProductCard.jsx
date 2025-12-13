import React from "react";

export default function ProductCard({ product, inWishlist, onToggleWishlist, onSelect }) {
  return (
    <article className="product-card" onClick={() => onSelect?.(product.id)}>
      <div className="product-image">
        <img src={product.image} alt={product.title} />
      </div>
      <h3 className="product-name">{product.title}</h3>
      <div className="product-price">${product.price}</div>
      <button
        className={`favorite ${inWishlist ? "favorite--active" : ""}`}
        onClick={(e) => {
          e.stopPropagation();
          onToggleWishlist?.(product.id);
        }}
      >
        ♥
      </button>
    </article>
  );
}
