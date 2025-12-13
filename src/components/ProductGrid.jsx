import React from "react";
import ProductCard from "./ProductCard.jsx";

export default function ProductGrid({ products, wishlist, onToggleWishlist, onSelectProduct }) {
  return (
    <div className="products-grid">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          inWishlist={wishlist?.includes(product.id)}
          onToggleWishlist={onToggleWishlist}
          onSelect={onSelectProduct}
        />
      ))}
    </div>
  );
}
