import { useTranslation } from "react-i18next";
import "./skills.css";
import Backend from "./Backend";
import Frontend from "./Frontend";
import Automation from "./Automation";
import Creative from "./Creative";
const Skills = () => {
  const {
    t
  } = useTranslation();
  return <section className="skills section">
            <h2 className="section__title">{t("Skills")}</h2>
            <span className="section__subtitle">{t("Tools and technologies I work with")}</span>
            <div className="skills__container container grid">
                <Frontend />
                <Backend />
                <Automation />
                <div className="skills__content">
                    <h3 className="skills__title">{t("Databases & Tools")}</h3>
                    <div className="skills__box">
                        <div className="skills__group">
                            {[["SQL", "Database queries"], ["PostgreSQL", "Relational databases"], ["MySQL", "Data management"], ["MongoDB", "Document databases"]].map(([name, description]) => <div className="skills__data" key={name}>
                                    <i className="bx bx-badge-check" aria-hidden="true"></i>
                                    <div>
                                        <h3 className="skills__name">{t(name)}</h3>
                                        <span className="skills__level">{t(description)}</span>
                                    </div>
                                </div>)}
                        </div>
                        <div className="skills__group">
                            {[["Redis", "Caching"], ["Docker", "Containers"], ["Git", "Version control"], ["REST APIs", "Service integrations"]].map(([name, description]) => <div className="skills__data" key={name}>
                                    <i className="bx bx-badge-check" aria-hidden="true"></i>
                                    <div>
                                        <h3 className="skills__name">{t(name)}</h3>
                                        <span className="skills__level">{t(description)}</span>
                                    </div>
                                </div>)}
                        </div>
                    </div>
                </div>
                <Creative />
                <div className="skills__content">
                    <h3 className="skills__title">{t("Office Tools")}</h3>
                    <div className="skills__box">
                        {[["Microsoft Excel", "Spreadsheets & data organization"], ["Microsoft Word", "Documents & formatting"], ["Microsoft PowerPoint", "Presentations & slide design"]].map(([name, description]) => <div className="skills__group" key={name}>
                                <div className="skills__data">
                                    <i className="bx bx-badge-check" aria-hidden="true"></i>
                                    <div>
                                        <h3 className="skills__name">{t(name)}</h3>
                                        <span className="skills__level">{t(description)}</span>
                                    </div>
                                </div>
                            </div>)}
                    </div>
                </div>
            </div>
        </section>;
};
export default Skills;
