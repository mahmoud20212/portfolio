import { useTranslation } from "react-i18next";
import "./whatsapp.css";

const WhatsApp = () => {
    const { t } = useTranslation();

    return (
        <a
            href="https://wa.me/970567748014"
            className="whatsapp-float"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("Chat on WhatsApp")}
            title={t("Chat on WhatsApp")}
        >
            <i className="bx bxl-whatsapp" aria-hidden="true"></i>
        </a>
    );
};

export default WhatsApp;
