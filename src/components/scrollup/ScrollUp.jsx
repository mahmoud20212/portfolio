import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import "./scrollup.css"

const ScrollUp = () => {
    const { t } = useTranslation();
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const updateVisibility = () => setVisible(window.scrollY >= 560);
        updateVisibility();
        window.addEventListener("scroll", updateVisibility, { passive: true });
        return () => window.removeEventListener("scroll", updateVisibility);
    }, []);
    return (
        <a href="#home" className={visible ? "scrollup show-scroll" : "scrollup"} aria-label={t("Back to top")} tabIndex={visible ? 0 : -1}>
            <i className="uil uil-arrow-up scrollup__icon" aria-hidden="true"></i>
        </a>
    );
}

export default ScrollUp;
