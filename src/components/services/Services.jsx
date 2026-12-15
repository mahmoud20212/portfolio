import { useTranslation } from "react-i18next";
import { useState } from "react";
import "./services.css";
const services = [{
  title: "Web Development",
  icon: "uil-arrow",
  description: "Turn your idea into a website or platform built around your goals and easy for your customers to use.",
  offers: ["Business websites, portfolios, and landing pages.", "Online stores, learning platforms, and service platforms.", "Custom systems and dashboards to manage your business.", "WordPress websites and improvements to existing sites.", "New features, performance improvements, and technical fixes."]
}, {
  title: "AI & Automation",
  icon: "uil-robot",
  description: "Save time and simplify everyday work with smart assistants and automations tailored to your business.",
  offers: ["AI assistants and chatbots for customer support.", "Assistants that answer questions using your business information.", "Automation of repetitive tasks using n8n and Make.", "Connecting apps and services to keep your tools working together.", "Workflows for appointments, orders, notifications, and follow-ups."]
}, {
  title: "Video Editing & AI Content",
  icon: "uil-video",
  description: "Turn your ideas and footage into engaging visual content that tells your story and connects with your audience.",
  offers: ["Video editing with CapCut and Adobe Premiere Pro.", "Short videos and reels for social media.", "AI-generated videos for creative and promotional content.", "AI-generated images tailored to your ideas.", "Captions, transitions, music, and sound for polished videos."]
}];
const Services = () => {
  const {
    t
  } = useTranslation();
  const [activeService, setActiveService] = useState(null);
  return <section className="services section">
            <h2 className="section__title">{t("Services")}</h2>
            <span className="section__subtitle">{t("How I can help")}</span>
            <div className="services__container container grid">
                {services.map(({
        title,
        icon,
        description,
        offers
      }, index) => <div className="services__content" key={title}>
                        <div>
                            <i className={`uil ${icon} services__icon`} aria-hidden="true"></i>
                            <h3 className="services__title">{t(title)}</h3>
                        </div>
                        <button type="button" className="services__button" onClick={() => setActiveService(index)} aria-expanded={activeService === index}>{t("View More")}

            <i className="uil uil-arrow-right services__button-icon" aria-hidden="true"></i>
                        </button>
                        <div className={activeService === index ? "services__modal active-modal" : "services__modal"}>
                            <div className="services__modal-content" role="dialog" aria-modal="true" aria-labelledby={`service-title-${index}`}>
                                <button type="button" onClick={() => setActiveService(null)} className="services__modal-close" aria-label={t("Close service details")}>
                                    <i className="uil uil-times" aria-hidden="true"></i>
                                </button>
                                <h3 className="services__modal-title" id={`service-title-${index}`}>{t(title)}</h3>
                                <p className="services__modal-description">{t(description)}</p>
                                <ul className="services__modal-services grid">
                                    {offers.map(offer => <li className="services__modal-service" key={offer}>
                                            <i className="uil uil-check-circle services__modal-icon" aria-hidden="true"></i>
                                            <p className="services__modal-info">{t(offer)}</p>
                                        </li>)}
                                </ul>
                            </div>
                        </div>
                    </div>)}
            </div>
        </section>;
};
export default Services;
