import React from "react";
import { useHomeProducts } from "../hooks/useProducts.js";
import LoadingSpinner from "../components/LoadingSpinner";
import ProductGrid from "../components/ProductGrid";

export default function Home({ wishlist, onToggleWishlist, onSelectProduct }) {
  const { data: products = [], isLoading, isError } = useHomeProducts(8);

  if (isLoading) return <LoadingSpinner />;
  if (isError) return <p>Ошибка загрузки товаров</p>;

  return (
    <main className="main">
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-season">NEW SEASON</h1>
          <h2 className="hero-title">Коллекция Осень-Зима 2025</h2>
          <p className="hero-subtitle">
            Элегантная женская одежда из натуральных тканей. 
            Итальянский дизайн, европейское качество.
          </p>
          <button className="btn btn-primary" onClick={() => onSelectProduct(products[0]?.id)}>
            Смотреть коллекцию
          </button>
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Популярные товары</h2>
        <ProductGrid
          products={products}
          wishlist={wishlist}
          onToggleWishlist={onToggleWishlist}
          onSelectProduct={onSelectProduct}
        />
      </section>
    </main>
  );
}
