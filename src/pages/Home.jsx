import HeroSlider from '../components/HeroSlider';
import ProductGrid from '../components/ProductGrid';
import { allProducts } from '../data/products';

function Home({ onNavigate, onSelectProduct, wishlist, onToggleWishlist }) {
  const featuredProducts = allProducts.slice(0, 4);

  return (
    <main className="main">
      <HeroSlider onNavigate={onNavigate} />

      <section className="section">
        <h2 className="section-title">New collection</h2>
        <ProductGrid
          products={featuredProducts}
          onClickProduct={onSelectProduct}
          wishlist={wishlist}
          onToggleWishlist={onToggleWishlist}
        />
      </section>

      <section className="section section-spring">
        <div className="section-spring-text">
          <h2 className="section-title">Вдохновленные весной</h2>
          <p className="section-paragraph">
            Лаконичные силуэты, спокойные оттенки и мягкие фактуры —
            коллекция создана, чтобы сопровождать в важные моменты.
          </p>
          <p className="section-paragraph">
            Каждый образ можно адаптировать под повседневный ритм или
            праздничные события.
          </p>
          <a href="#" className="link-underline">О бренде</a>
        </div>
        <div className="section-spring-images">
          <div className="spring-image spring-image--left" />
          <div className="spring-image spring-image--right" />
        </div>
      </section>

      <section className="section">
        <h2 className="section-title">Успей купить</h2>
        <ProductGrid
          products={allProducts.slice(4, 8)}
          onClickProduct={onSelectProduct}
          wishlist={wishlist}
          onToggleWishlist={onToggleWishlist}
        />
      </section>
    </main>
  );
}

export default Home;
