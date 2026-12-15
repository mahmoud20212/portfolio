import { useTranslation } from "react-i18next";
import "./protfolio.css";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Data } from "./Data";
const Portfolio = () => {
  const {
    t
  } = useTranslation();
  const [toggleState, setToggle] = useState('');
  const dataState = toggleState === '' ? Data : Data.filter(item => item.category === toggleState);
  const [selectedProject, setSelectedProject] = useState(null);
  const [imageIndex, setImageIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const projectDialog = useRef(null);
  const projectGrid = useRef(null);
  const filterAnimation = useRef(null);
  const previousGridHeight = useRef(null);

  useLayoutEffect(() => {
    if (previousGridHeight.current === null) return;
    const grid = projectGrid.current;
    const targetHeight = grid.getBoundingClientRect().height;
    if (!grid.animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      previousGridHeight.current = null;
      return;
    }
    const animation = grid.animate([
      { height: `${previousGridHeight.current}px`, opacity: 0.65 },
      { height: `${targetHeight}px`, opacity: 1 },
    ], { duration: 280, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
    previousGridHeight.current = null;
    filterAnimation.current = animation;
    grid.style.overflow = "hidden";
    animation.onfinish = () => { grid.style.overflow = ""; };
    return () => {
      animation.cancel();
      grid.style.overflow = "";
    };
  }, [toggleState]);
  useEffect(() => {
    if (!selectedProject) return;
    const dialog = projectDialog.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedProject]);
  const openProject = project => {
    setImageIndex(0);
    setIsZoomed(false);
    setSelectedProject(project);
  };
  const changeImage = offset => {
    setImageIndex(index => (index + offset + selectedProject.screenshots.length) % selectedProject.screenshots.length);
    setIsZoomed(false);
  };
  function filterCategory(category) {
    if (category === toggleState) return;
    const grid = projectGrid.current;
    const currentHeight = grid.getBoundingClientRect().height;
    filterAnimation.current?.cancel();
    previousGridHeight.current = currentHeight;
    setToggle(category);
  }
  return <section className="portfolio section">
            <h2 className="section__title">{t("Portfolio")}</h2>
            <span className="section__subtitle">{t("Most recent work")}</span>

            <div className="portfolio__container container">
                <div className="portfolio__tabs">
                    {[["", "All"], ["web", "Web"], ["automation", "AI & Automation"]].map(([category, label]) => (
                      <button type="button" key={category} onClick={() => filterCategory(category)} aria-pressed={toggleState === category} className={toggleState === category ? "portfolio__button portfolio__active button--flex" : "portfolio__button button--flex"}>
                        {t(label)}
                      </button>
                    ))}
                </div>
                <div className="portfolio__sections grid" ref={projectGrid}>
                    {dataState.map(project => {
          const {
            id,
            title,
            description,
            image,
            link,
            linkLabel = "Live Preview",
            screenshots
          } = project;
          return <div key={id} className="portfolio__card">
                                    {screenshots ? <button type="button" className="portfolio__cover" onClick={() => openProject(project)} aria-label={t("View {{title}} project details", {
              title: t(title)
            })}>
                                            <img src={image} alt={t("{{title}} website preview", {
                title: t(title)
              })} className="portfolio__img" width="720" height="405" loading="lazy" decoding="async" />
                                        </button> : <img src={image} alt={t("{{title}} website preview", {
              title: t(title)
            })} className="portfolio__img" width="720" height="405" loading="lazy" decoding="async" />}
                                    <h3 className="portfolio__title">{t(title)}</h3>
                                    <p className="portfolio__description">{t(description)}</p>
                                    {screenshots && <button type="button" className="portfolio__link" onClick={() => openProject(project)}>{t("View Project")}

                  <i className="bx bx-right-arrow-alt portfolio__button-icon" aria-hidden="true"></i>
                                        </button>}
                
                                    {link && <a href={link} className="portfolio__link" target="_blank" rel="noopener noreferrer" aria-label={t(linkLabel === "Watch Demo" ? "Watch demo of {{title}}" : "Live Preview of {{title}}", {
              title: t(title)
            })}>{t(linkLabel)}

                  <i className="bx bx-right-arrow-alt portfolio__button-icon" aria-hidden="true"></i>
                                    </a>}
                                </div>;
        })}
          
                </div>
            </div>
            <dialog ref={projectDialog} className="portfolio__dialog" aria-labelledby="project-dialog-title" onClose={() => setSelectedProject(null)} onClick={event => {
      if (event.target === event.currentTarget) projectDialog.current.close();
    }} onKeyDown={event => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        changeImage(-1);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        changeImage(1);
      }
    }}>
        
                {selectedProject && <div className="portfolio__dialog-body">
                        <header className="portfolio__dialog-header">
                            <h2 id="project-dialog-title">{t(selectedProject.title)}</h2>
                            <button type="button" className="portfolio__dialog-close" onClick={() => projectDialog.current.close()} aria-label={t("Close project details")} autoFocus>
                                <i className="uil uil-times" aria-hidden="true"></i>
                            </button>
                        </header>
                        <div className="portfolio__dialog-layout">
                        <div className="portfolio__dialog-media">
                        <figure className="portfolio__gallery">
                            <button type="button" className={`portfolio__gallery-image${isZoomed ? " portfolio__gallery-image--zoomed" : ""}`} onClick={() => setIsZoomed(zoomed => !zoomed)} aria-label={isZoomed ? t("Fit screenshot to window") : t("Enlarge screenshot")} aria-pressed={isZoomed}>
                                <img src={selectedProject.screenshots[imageIndex].src} alt={t(selectedProject.screenshots[imageIndex].caption)} />
                            </button>
                            <figcaption className="portfolio__gallery-controls">
                                <button type="button" onClick={() => changeImage(-1)} aria-label={t("Previous screenshot")}><i className="uil uil-angle-left" aria-hidden="true"></i></button>
                                <span aria-live="polite">{imageIndex + 1} / {selectedProject.screenshots.length} · {t(selectedProject.screenshots[imageIndex].caption)}</span>
                                <button type="button" onClick={() => changeImage(1)} aria-label={t("Next screenshot")}><i className="uil uil-angle-right" aria-hidden="true"></i></button>
                            </figcaption>
                        </figure>
                        <div className="portfolio__thumbnails" aria-label={t("Project screenshots")}>
                            {selectedProject.screenshots.map(({
                src,
                caption
              }, index) => <button type="button" key={src} aria-label={t(caption)} aria-pressed={imageIndex === index} onClick={() => {
                setImageIndex(index);
                setIsZoomed(false);
              }}>
                                    <img src={src} alt="" loading="lazy" />
                                </button>)}
                        </div>
                        </div>
                        <div className="portfolio__dialog-details">
                        <p className="portfolio__project-description">{t(selectedProject.details)}</p>
                        <h3>{t("Key Features")}</h3>
                        <ul className="portfolio__features">{selectedProject.features.map(feature => <li key={feature}>{t(feature)}</li>)}</ul>
                        {selectedProject.technologies?.length > 0 && <>
                                <h3>{t("Technologies")}</h3>
                                <ul className="portfolio__technologies">{selectedProject.technologies.map(technology => <li key={technology}>{t(technology)}</li>)}</ul>
                            </>}
              
                        </div>
                        </div>
                    </div>}
        
            </dialog>
        </section>;
};
export default Portfolio;
