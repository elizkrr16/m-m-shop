import { useState } from 'react';
import ProductGrid from '../components/ProductGrid';
import { allProducts, categories } from '../data/products';

function Catalog({ onSelectProduct, wishlist, onToggleWishlist }) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredProducts =
    selectedCategory === 'all'
      ? allProducts
      : allProducts.filter((p) => p.category === selectedCategory);

  return (
    <main className="main">
      <section className="section">
        <h1 className="section-title">Каталог</h1>

        <div className="catalog-filters">
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`filter-btn ${selectedCategory === cat.id ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat.id)}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <ProductGrid
          products={filteredProducts}
          onClickProduct={onSelectProduct}
          wishlist={wishlist}
          onToggleWishlist={onToggleWishlist}
        />
      </section>
    </main>
  );
}

export default Catalog;
