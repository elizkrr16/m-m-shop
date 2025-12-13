import React from "react";
export default function Header({
  
  currentPage,
  onNavigate,
  wishlistCount,
  user,
  onLogout,
}) 
{
  const isActive = (path) => currentPage === path;

  return (
    <header className="header">
      <div className="header__inner">
        <nav className="header__nav">
          <button
            className={
              "header__link" + (isActive("/") ? " header__link--active" : "")
            }
            onClick={() => onNavigate("/")}
          >
            Новинки
          </button>
          <button
            className={
              "header__link" +
              (isActive("/catalog") ? " header__link--active" : "")
            }
            onClick={() => onNavigate("/catalog")}
          >
            Одежда
          </button>
          <button className="header__link" onClick={() => onNavigate("/accessories")}>
            Аксессуары
          </button>
          <button className="header__link" onClick={() => onNavigate("/sale")}>
            SALE
          </button>
          {/* НОВОСТИ */}
          <button
            className={
              "header__link" +
              (isActive("/news") ? " header__link--active" : "")
            }
            onClick={() => onNavigate("/news")}
          >
            Новости
          </button>
        </nav>

        <div className="header__logo" onClick={() => onNavigate("/")}>
          M&amp;M
        </div>

        <div className="header__right">
          {/* поиск */}
          <button className="header__icon" aria-label="Поиск">
            🔍
          </button>

          {/* избранное */}
          <button
            className="header__icon"
            aria-label="Избранное"
            onClick={() => onNavigate("/wishlist")}
          >
            ♡
            {wishlistCount > 0 && (
              <span className="header__badge">{wishlistCount}</span>
            )}
          </button>

          {/* личный кабинет */}
          <button
            className="header__icon"
            aria-label="Личный кабинет"
            onClick={() =>
              user ? onNavigate("/profile") : onNavigate("/auth")
            }
          >
            👤
          </button>
        </div>
      </div>
    </header>
    
  );
}

