import { useTranslation } from "react-i18next";
const skills = [["CapCut", "Video editing"], ["Adobe Premiere Pro", "Video editing"], ["AI Video Generation", "AI-powered videos"], ["AI Image Generation", "AI-powered visuals"]];
const Creative = () => {
  const {
    t
  } = useTranslation();
  return <div className="skills__content">
        <h3 className="skills__title">{t("Video Editing & AI Content")}</h3>
        <div className="skills__box">
            {[skills.slice(0, Math.ceil(skills.length / 2)), skills.slice(Math.ceil(skills.length / 2))].map((group, index) => <div className="skills__group" key={index}>
                    {group.map(([name, description]) => <div className="skills__data" key={name}>
                            <i className="bx bx-badge-check" aria-hidden="true"></i>
                            <div>
                                <h3 className="skills__name">{t(name)}</h3>
                                <span className="skills__level">{t(description)}</span>
                            </div>
                        </div>)}
                </div>)}
        </div>
    </div>;
};
export default Creative;
