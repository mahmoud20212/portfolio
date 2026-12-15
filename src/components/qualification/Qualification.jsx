import { useTranslation } from "react-i18next";
import { useLayoutEffect, useRef, useState } from "react";
import "./qualification.css";
const qualifications = {
  education: [{
    title: "Bachelor's Degree in Computer Information Systems",
    organization: "Al-Quds Open University",
    date: "Jan 2020 – Feb 2025",
    details: "Minor: Information Security · Grade: 89.06%"
  }],
  experience: [{
    title: "AI & Intelligent Automation Trainee",
    organization: "WAC Freelance Incubator - Gaza",
    date: "Aug 2026 – Present",
    details: "Internship · On-site · Gaza, Palestine"
  }, {
    title: "Freelance Software Engineer",
    organization: "Self-employed",
    date: "Jan 2023 – Present",
    details: "Remote",
    description: "Developing custom websites, e-commerce platforms, and business systems, alongside AI assistants, workflow automation, and video content. Working closely with clients to understand their needs and deliver practical solutions with attention to quality, usability, and detail."
  }, {
    title: "SEO Specialist",
    organization: "Cryptonaat",
    date: "Feb 2022 – Jan 2023",
    details: "Freelance · Remote",
    description: "Managed SEO strategies to improve search visibility and website performance, contributed to image annotation research, and collaborated with the founding and technical teams."
  }]
};
const Qualification = () => {
  const {
    t
  } = useTranslation();
  const [activeTab, setActiveTab] = useState("education");
  const panels = useRef(null);
  const previousHeight = useRef(null);
  const switchTab = id => {
    if (id === activeTab) return;
    previousHeight.current = panels.current.getBoundingClientRect().height;
    setActiveTab(id);
  };
  useLayoutEffect(() => {
    const container = panels.current;
    if (previousHeight.current === null || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !container.animate) return;
    const targetHeight = container.getBoundingClientRect().height;
    const animation = container.animate([{
      height: `${previousHeight.current}px`
    }, {
      height: `${targetHeight}px`
    }], {
      duration: 350,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)"
    });
    container.style.overflow = "hidden";
    animation.onfinish = () => {
      container.style.overflow = "";
    };
    return () => {
      animation.cancel();
      container.style.overflow = "";
    };
  }, [activeTab]);
  return <section className="qualification section">
            <h2 className="section__title">{t("Qualification")}</h2>
            <span className="section__subtitle">{t("My professional journey")}</span>
            <div className="qualification__container container">
                <div className="qualification__tabs" role="tablist" aria-label={t("Qualifications")}>
                    {[["education", "Education", "uil-graduation-cap"], ["experience", "Experience", "uil-briefcase-alt"]].map(([id, label, icon]) => <button type="button" key={id} id={`qualification-tab-${id}`} role="tab" aria-selected={activeTab === id} aria-controls={`qualification-panel-${id}`} className={`qualification__button button--flex ${activeTab === id ? "qualification__active" : ""}`} onClick={() => switchTab(id)}>

                            <i className={`uil ${icon} qualification__icon`} aria-hidden="true"></i>
                            {t(label)}
                        </button>)}
                </div>
                <div className="qualification__sections" ref={panels}>
                    {Object.entries(qualifications).map(([id, entries]) => <div key={id} id={`qualification-panel-${id}`} role="tabpanel" aria-labelledby={`qualification-tab-${id}`} hidden={activeTab !== id}>
                            {entries.map(({
            title,
            organization,
            date,
            details,
            description
          }, index) => <div className="qualification__data" key={title}>
                                    {index % 2 === 1 && <div aria-hidden="true"></div>}
                                    {index % 2 === 1 && <div aria-hidden="true">
                                            <span className="qualification__rounder"></span>
                                            {index < entries.length - 1 && <span className="qualification__line"></span>}
                                        </div>}

                                    <div className="qualification__entry">
                                        <h3 className="qualification__title">{t(title)}</h3>
                                        <span className="qualification__subtitle">{t(organization)}</span>
                                        <p className="qualification__details">{t(details)}</p>
                                        <div className="qualification__calender">
                                            <i className="uil uil-calendar-alt" aria-hidden="true"></i>{" "}
                                            {t(date)}
                                        </div>
                                        {description && <p className="qualification__description">{t(description)}</p>}
                                    </div>
                                    {index % 2 === 0 && <div aria-hidden="true">
                                            <span className="qualification__rounder"></span>
                                            {index < entries.length - 1 && <span className="qualification__line"></span>}
                                        </div>}

                                </div>)}
                        </div>)}
                </div>
            </div>
        </section>;
};
export default Qualification;
