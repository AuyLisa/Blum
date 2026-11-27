import { useState } from "react";
import { Link } from "react-router-dom";

export default function HomeHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="header">
      <a href="/" className="header__logo">
        <img src="/images/basic/Blum.png" alt="Blum" />
      </a>

      <nav className="header__nav">
        <a
          href="tel:+77777777777"
          className="header__icon"
          aria-label="Позвонить"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
          </svg>
        </a>

        <button
          type="button"
          className="header__icon header__burger"
          aria-label="Открыть меню"
          onClick={() => setMenuOpen(true)}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </nav>

      {/* ─── Выезжающее меню ─── */}
      <div
        className={`mobile-menu ${menuOpen ? "mobile-menu--open" : ""}`}
        aria-hidden={!menuOpen}
      >
        {/* Затемнение фона */}
        <div className="mobile-menu__backdrop" onClick={closeMenu}></div>

        {/* Панель меню */}
        <div className="mobile-menu__panel">
          {/* Крестик закрытия */}
          <button
            type="button"
            className="mobile-menu__close"
            aria-label="Закрыть меню"
            onClick={closeMenu}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <line x1="6" y1="6" x2="18" y2="18" />
              <line x1="18" y1="6" x2="6" y2="18" />
            </svg>
          </button>

          {/* Ссылки */}
          <nav className="mobile-menu__nav">
            <Link
              to="/#catalog"
              onClick={closeMenu}
              className="mobile-menu__link"
            >
              Каталог
            </Link>
            <Link
              to="/#dopYslygi"
              onClick={closeMenu}
              className="mobile-menu__link"
            >
              Услуги
            </Link>
            <Link
              to="/#questions"
              onClick={closeMenu}
              className="mobile-menu__link"
            >
              Вопросы
            </Link>
            <Link
              to="/#contacts"
              onClick={closeMenu}
              className="mobile-menu__link"
            >
              Контакты
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
