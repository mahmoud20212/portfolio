import { useTranslation } from "react-i18next";
import { useEffect, useRef, useState } from "react";
import "./header.css";
import mark from "../../assets/mo.svg";

const links = [
  ["#home", "Home", "estate"],
  ["#about", "About", "user"],
  ["#skills", "Skills", "file"],
  ["#services", "Services", "briefcase-alt"],
  ["#portfolio", "Portfolio", "scenery"],
  ["#contact", "Contact", "message"],
];

const Header = () => {
  const { t, i18n } = useTranslation();
  const [isOpen, setOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("#home");
  const header = useRef(null);
  const menu = useRef(null);
  const toggle = useRef(null);

  useEffect(() => {
    const updateShadow = () => header.current.classList.toggle("scroll-header", window.scrollY >= 80);
    updateShadow();
    window.addEventListener("scroll", updateShadow, { passive: true });
    return () => window.removeEventListener("scroll", updateShadow);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const desktop = window.matchMedia("(min-width: 769px)");
    const close = () => setOpen(false);
    const outside = event => {
      if (!header.current.contains(event.target)) close();
    };
    menu.current.querySelector("a").focus({ preventScroll: true });
    document.addEventListener("pointerdown", outside);
    desktop.addEventListener("change", close);
    return () => {
      document.removeEventListener("pointerdown", outside);
      desktop.removeEventListener("change", close);
    };
  }, [isOpen]);

  const closeMenu = () => {
    setOpen(false);
    requestAnimationFrame(() => toggle.current?.focus({ preventScroll: true }));
  };

  const navigate = href => {
    setActiveNav(href);
    setOpen(false);
  };

  return (
    <header ref={header} className={isOpen ? "header header--menu-open" : "header"}>
      <nav className="nav container" onKeyDown={event => {
        if (isOpen && event.key === "Escape") closeMenu();
      }}>
        <a href="#home" className="nav__logo" onClick={() => navigate("#home")}>
          <img src={mark} width="64" height="38" alt={t("Mahmoud Ouda")} />
        </a>
        <div ref={menu} id="nav-menu" className={isOpen ? "nav__menu show-menu" : "nav__menu"}>
          <ul className="nav__list grid">
            {links.map(([href, label, icon]) => (
              <li className="nav__item" key={href}>
                <a href={href} onClick={() => navigate(href)}
                  className={activeNav === href ? "nav__link active-link" : "nav__link"}>
                  <i className={"uil uil-" + icon + " nav__icon"} aria-hidden="true" />
                  {t(label)}
                </a>
              </li>
            ))}
          </ul>
          <button type="button" className="nav__close" aria-label={t("Close menu")} onClick={closeMenu}>
            <i className="uil uil-times" aria-hidden="true" />
          </button>
        </div>
        <div className="nav__actions">
          <button type="button" className="nav__language" onClick={() => i18n.changeLanguage(i18n.resolvedLanguage === 'ar' ? 'en' : 'ar')} aria-label={t(i18n.resolvedLanguage === 'ar' ? 'Switch to English' : 'Switch to Arabic')} lang={i18n.resolvedLanguage === 'ar' ? 'en' : 'ar'}>
          <i className="uil uil-globe" aria-hidden="true"></i>
          {i18n.resolvedLanguage === 'ar' ? 'EN' : 'العربية'}
          </button>
          <button ref={toggle} type="button" className="nav__toggle" aria-controls="nav-menu"
            aria-expanded={isOpen} aria-label={t("Open menu")} onClick={() => setOpen(true)}>
            <i className="uil uil-apps" aria-hidden="true" />
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
