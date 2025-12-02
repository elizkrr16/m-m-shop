import { useState } from 'react';

function Header({ currentPage, onNavigate, wishlistCount }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleNavClick = (path) => {
    onNavigate(path);
    setIsMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header-inner">
        <button
          className="burger"
          aria-label="Открыть меню"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span />
          <span />
        </button>

        <nav className={`header-nav ${isMenuOpen ? 'header-nav--open' : ''}`}>
          <button
            className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
            onClick={() => handleNavClick('/')}
          >
            Новинки
          </button>
          <button
            className={`nav-link ${currentPage === 'catalog' ? 'active' : ''}`}
            onClick={() => handleNavClick('/catalog')}
          >
            Каталог
          </button>
          <button
            className={`nav-link ${currentPage === 'admin' ? 'active' : ''}`}
            onClick={() => handleNavClick('/admin')}
          >
            Новости
          </button>
        </nav>

        <div className="header-logo">M&amp;M</div>

        <div className="header-right">
          <div className="search">
            <span className="search-icon">⌕</span>
            <input
              className="search-input"
              type="text"
              placeholder="Поиск"
            />
          </div>
          <button
            className="icon-btn"
            aria-label="Избранное"
            onClick={() => handleNavClick('/wishlist')}
            title={`Избранное (${wishlistCount})`}
          >
            ♡ <span className="wishlist-badge">{wishlistCount}</span>
          </button>
          <button className="icon-btn" aria-label="Профиль">👤</button>
          <button className="icon-btn" aria-label="Корзина">🛒</button>
        </div>
      </div>
    </header>
  );
}

export default Header;
