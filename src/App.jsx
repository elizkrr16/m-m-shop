import { useState } from 'react';
import { PAGES } from './data/constants';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Product from './pages/Product';
import Wishlist from './pages/Wishlist';
import Admin from './pages/Admin';

function App() {
  const [currentPage, setCurrentPage] = useState(PAGES.HOME);
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [wishlist, setWishlist] = useState([]);

  const handleNavigate = (path) => {
    if (path.startsWith('/product/')) {
      const id = parseInt(path.split('/')[2], 10);
      setSelectedProductId(id);
      setCurrentPage(PAGES.PRODUCT);
    } else if (path === '/') {
      setCurrentPage(PAGES.HOME);
    } else if (path === '/catalog') {
      setCurrentPage(PAGES.CATALOG);
    } else if (path === '/wishlist') {
      setCurrentPage(PAGES.WISHLIST);
    } else if (path === '/admin') {
      setCurrentPage(PAGES.ADMIN);
    }
  };

  const handleSelectProduct = (id) => {
    setSelectedProductId(id);
    setCurrentPage(PAGES.PRODUCT);
  };

  const handleToggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((wId) => wId !== id) : [...prev, id]
    );
  };

  return (
    <div className="page">
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        wishlistCount={wishlist.length}
      />

      {currentPage === PAGES.HOME && (
        <Home
          onNavigate={handleNavigate}
          onSelectProduct={handleSelectProduct}
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
        />
      )}

      {currentPage === PAGES.CATALOG && (
        <Catalog
          onSelectProduct={handleSelectProduct}
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
        />
      )}

      {currentPage === PAGES.PRODUCT && (
        <Product
          productId={selectedProductId}
          onNavigate={handleNavigate}
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
        />
      )}

      {currentPage === PAGES.WISHLIST && (
        <Wishlist
          wishlist={wishlist}
          onSelectProduct={handleSelectProduct}
          onToggleWishlist={handleToggleWishlist}
          onNavigate={handleNavigate}
        />
      )}

      {currentPage === PAGES.ADMIN && <Admin />}

      <Footer />
    </div>
  );
}

export default App;
