import Social from "../home/Social";
import logo from "../../intro.svg";
import { useTranslation } from "react-i18next";
import "./footer.css";
const Footer = () => {
  const {
    t
  } = useTranslation();
  return <footer className="footer">
            <div className="footer__container container">
                <a className="footer__title" href="#home" aria-label={t("Home")}>
                    <img src={logo} width="4249" height="865" alt={t("Mahmoud Ouda")} />
                </a>
                <ul className="footer__list">
                    <li>
                        <a href="#about" className="footer__link">{t("About")}</a>
                    </li>
                    <li>
                        <a href="#portfolio" className="footer__link">{t("Projects")}</a>
                    </li>
                    <li>
                        <a href="#testimonials" className="footer__link">{t("Testimonials")}</a>
                    </li>
                </ul>
                <div className="footer__social"><Social /></div>
                <span className="footer__copy">{t("© Mahmoud Ouda. All rights reserved")}

        </span>
            </div>
        </footer>;
};
export default Footer;
