import { useEffect, useState } from 'react';

import { PAGES } from './data/constants';

import Header from './components/Header';
import Footer from './components/Footer';

import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Product from './pages/Product';
import Wishlist from './pages/Wishlist';
import News from './pages/News';
import Auth from './pages/Auth';
import Profile from './pages/Profile';
import Admin from './pages/Admin';

import { useAppDispatch } from './store/hooks/useAppDispatch.js';
import { useAppSelector } from './store/hooks/useAppSelector.js';

import { setWishlist, toggleWishlist } from './store/slices/productsSlice.js';

function App() {
  const dispatch = useAppDispatch();

  const [currentPage, setCurrentPage] = useState(PAGES.HOME);
  const [selectedProductId, setSelectedProductId] = useState(null);

  const wishlist = useAppSelector((state) => state.products.wishlist);

  const [user, setUser] = useState(null); // { username, role } | null

  // восстановить wishlist из localStorage -> Redux
  useEffect(() => {
    try {
      const savedWishlist = localStorage.getItem('m-m-wishlist');
      dispatch(setWishlist(savedWishlist ? JSON.parse(savedWishlist) : []));
    } catch {
      dispatch(setWishlist([]));
    }
  }, [dispatch]);

  // сохранять wishlist в localStorage из Redux
  useEffect(() => {
    try {
      localStorage.setItem('m-m-wishlist', JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  useEffect(() => {
    const saved = localStorage.getItem('m-m-user');
    if (saved) {
      try {
        setUser(JSON.parse(saved));
      } catch {
        setUser(null);
      }
    }
  }, []);

  // сохранять user
  useEffect(() => {
    try {
      if (user) localStorage.setItem('m-m-user', JSON.stringify(user));
      else localStorage.removeItem('m-m-user');
    } catch {
      // ignore
    }
  }, [user]);

  const handleNavigate = (path) => {
    if (path.startsWith('/product/')) {
      const id = parseInt(path.split('/')[2], 10);
      setSelectedProductId(id);
      setCurrentPage(PAGES.PRODUCT);
    } else if (path === '/') setCurrentPage(PAGES.HOME);
    else if (path === '/catalog') setCurrentPage(PAGES.CATALOG);
    else if (path === '/wishlist') setCurrentPage(PAGES.WISHLIST);
    else if (path === '/news') setCurrentPage(PAGES.NEWS);
    else if (path === '/auth') setCurrentPage(PAGES.AUTH);
    else if (path === '/profile') setCurrentPage(PAGES.PROFILE);
    else if (path === '/admin') setCurrentPage(PAGES.ADMIN);

    window.scrollTo(0, 0);
  };

  const handleSelectProduct = (id) => {
    setSelectedProductId(id);
    setCurrentPage(PAGES.PRODUCT);
    window.scrollTo(0, 0);
  };

  const handleToggleWishlist = (id) => {
    dispatch(toggleWishlist(id));
  };

  // login / register 
  const handleAuthSubmit = ({ username, password }) => {
    const login = String(username).trim().toLowerCase();
    const role = login === 'admin' && password === '12345' ? 'admin' : 'user';

    const newUser = { username: login, role };
    setUser(newUser);

    setCurrentPage(PAGES.PROFILE);
    window.scrollTo(0, 0);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage(PAGES.HOME);
    window.scrollTo(0, 0);
  };

  return (
    <div className="page">
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        wishlistCount={wishlist.length}
        user={user}
        onLogout={handleLogout}
      />

      {currentPage === PAGES.HOME && (
        <Home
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

      {currentPage === PAGES.NEWS && <News />}

      {currentPage === PAGES.AUTH && (
        <Auth onSubmitAuth={handleAuthSubmit} user={user} />
      )}

      {currentPage === PAGES.PROFILE && (
        <Profile user={user} onNavigate={handleNavigate} />
      )}

      {currentPage === PAGES.ADMIN &&
        (user?.role === 'admin' ? (
          <Admin />
        ) : (
          <Profile user={user} onNavigate={handleNavigate} />
        ))}

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
