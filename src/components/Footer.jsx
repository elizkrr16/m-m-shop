function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-logo">M&amp;M</div>

        <div className="footer-columns">
          <div className="footer-column">
            <h4 className="footer-title">Помощь</h4>
            <a href="#" className="footer-link">Оплата</a>
            <a href="#" className="footer-link">Доставка</a>
            <a href="#" className="footer-link">Возврат и обмен</a>
          </div>
          <div className="footer-column">
            <h4 className="footer-title">Компания</h4>
            <a href="#" className="footer-link">О нас</a>
            <a href="#" className="footer-link">Наши магазины</a>
            <a href="#" className="footer-link">Контакты</a>
          </div>
          <div className="footer-column">
            <h4 className="footer-title">Следите за нами</h4>
            <a href="#" className="footer-link">TikTok</a>
            <a href="#" className="footer-link">VK</a>
            <a href="#" className="footer-link">Telegram</a>
            <a href="#" className="footer-link">Pinterest</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p className="footer-copy">
          Все права защищены © 2025 M&amp;M. Политика конфиденциальности.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
