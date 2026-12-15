import { useTranslation } from "react-i18next";
const Info = () => {
  const {
    t
  } = useTranslation();
  return <div className="about__info grid">
            <div className="about__box">
                <i className='bx bx-award about__icon'></i>
                <h3 className="about__title">{t("Experience")}</h3>
                <span className="about__subtitle">{t("4 Years Working")}</span>
            </div>
            <div className="about__box">
                <i className='bx bx-briefcase about__icon'></i>
                <h3 className="about__title">{t("Completed")}</h3>
                <span className="about__subtitle">{t("10 + Projects")}</span>
            </div>
            <div className="about__box">
                <i className='bx bx-support about__icon'></i>
                <h3 className="about__title">{t("Support")}</h3>
                <span className="about__subtitle">{t("Online 24/7")}</span>
            </div>
        </div>;
};
export default Info;
