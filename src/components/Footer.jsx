import React from "react";

export default function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__logo">M&amp;M</div>

        <div className="footer__columns">
          <div className="footer__column">
            <div className="footer__title">Помощь</div>
            <button className="footer__link">Оплата</button>
            <button className="footer__link">Доставка</button>
            <button className="footer__link">Возврат и обмен</button>
          </div>

          <div className="footer__column">
            <div className="footer__title">Компания</div>
            <button
              className="footer__link"
              onClick={() => onNavigate("/about")}
            >
              О нас
            </button>
            <button className="footer__link">Наши магазины</button>
            <button className="footer__link">Контакты</button>
            {/* НОВОСТИ */}
            <button
              className="footer__link"
              onClick={() => onNavigate("/news")}
            >
              Новости
            </button>
          </div>

          <div className="footer__column">
            <div className="footer__title">Следите за нами</div>
            <a className="footer__link" href="#">
              TikTok
            </a>
            <a className="footer__link" href="#">
              Vk
            </a>
            <a className="footer__link" href="#">
              Telegram
            </a>
            <a className="footer__link" href="#">
              Pinterest
            </a>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <span>
          Все права защищены. Пользовательское соглашение. Политика
          конфиденциальности.
        </span>
        <span>© 2025 mmbamali.ru</span>
      </div>
    </footer>
  );
}
