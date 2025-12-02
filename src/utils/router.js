import { PAGES } from '../data/constants';

export const navigateTo = (path, setCurrentPage, setProductId = null) => {
  if (path.startsWith('/product/')) {
    const id = parseInt(path.split('/')[2], 10);
    setProductId(id);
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
