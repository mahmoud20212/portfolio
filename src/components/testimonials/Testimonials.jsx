import { useTranslation } from "react-i18next";
import "./testimonials.css";
import { useEffect, useRef, useState } from "react";
import { Data } from "./Data";
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

// import required modules
import { Pagination } from 'swiper/modules';
const Testimonials = () => {
  const {
    t,
    i18n
  } = useTranslation();
  const [expandedReviews, setExpandedReviews] = useState({});
  const [overflowingReviews, setOverflowingReviews] = useState({});
  const reviewElements = useRef({});
  useEffect(() => {
    let disposed = false;
    const measure = () => {
      if (disposed) return;
      const overflow = {};
      Object.entries(reviewElements.current).forEach(([id, element]) => {
        if (!element) return;
        const height = element.scrollHeight;
        element.style.setProperty("--review-height", `${height}px`);
        const lineHeight = parseFloat(getComputedStyle(element).lineHeight);
        const range = document.createRange();
        range.selectNodeContents(element);
        const lines = [];
        for (const rect of range.getClientRects()) {
          if (rect.width > 0 && !lines.some(top => Math.abs(top - rect.top) < lineHeight / 2)) {
            lines.push(rect.top);
          }
        }
        overflow[id] = lines.length > 2;
      });
      setOverflowingReviews(previous => JSON.stringify(previous) === JSON.stringify(overflow) ? previous : overflow);
    };
    const observer = new ResizeObserver(measure);
    Object.values(reviewElements.current).forEach(element => element && observer.observe(element));
    measure();
    document.fonts?.ready.then(measure);
    document.fonts?.addEventListener('loadingdone', measure);
    return () => {
      disposed = true;
      observer.disconnect();
      document.fonts?.removeEventListener('loadingdone', measure);
    };
  }, [i18n.resolvedLanguage]);
  const toggleReview = id => {
    setExpandedReviews(reviews => ({
      ...reviews,
      [id]: !reviews[id]
    }));
  };
  return <section className="testimonials container section">
            <h2 className="section__title">{t("My clients say")}</h2>
            <span className="section__subtitle">{t("Testimonials")}</span>
            <Swiper key={i18n.resolvedLanguage} dir={i18n.dir()}
    // slidesPerView={1}
    rewind={true} grabCursor={true} spaceBetween={24} pagination={{
      clickable: true
    }} breakpoints={{
      576: {
        slidesPerView: 2
      },
      768: {
        slidesPerView: 2,
        spaceBetween: 48
      },
      992: {
        slidesPerView: 3,
        spaceBetween: 24
      }
    }} modules={[Pagination]} className="mySwiper testimonials__container">
        
                {Data.map(({
        id,
        image,
        title,
        description,
        language,
        link
      }) => {
        const isLong = overflowingReviews[id];
        const isExpanded = Boolean(expandedReviews[id]);
        return <SwiperSlide className="testimonial__card" key={id}>
                            <div className="testimonial__header">
                                <img src={image} width="60" height="60" className="testimonial__img" alt="" loading="lazy" decoding="async" />
                                <div className="testimonial__identity">
                                    <h3 className="testimonial__name">{t(title)}</h3>
                                    <div className="testimonial__rating" role="img" aria-label={t("5 out of 5 stars")}>
                                        {Array.from({
                  length: 5
                }, (_, index) => <i className="bx bxs-star" key={index} aria-hidden="true"></i>)}
                                    </div>
                                </div>
                            </div>
                            {description && <div className="testimonial__text" lang={language} dir={language === "ar" ? "rtl" : undefined}>
                                    <p id={`testimonial-text-${id}`} ref={element => {
              reviewElements.current[id] = element;
            }} className={`testimonial__description testimonial__excerpt${isExpanded ? " testimonial__excerpt--expanded" : ""}`}>
                  {t(description)}</p>
                                </div>}
              
                            {isLong && <button type="button" className="testimonial__toggle" aria-expanded={isExpanded} aria-controls={`testimonial-text-${id}`} onClick={() => toggleReview(id)}>
                                    {isExpanded ? t("View Less") : t("View More")}
                                    <i className="uil uil-angle-down testimonial__toggle-icon" aria-hidden="true"></i>
                                </button>}
              
                            {link && <a href={link} target="_blank" rel="noopener noreferrer" className="testimonial__link" aria-label={t("Read {{title}}'s review on Mostaql", {
            title: t(title)
          })}>{t("View Review on Mostaql")}

                <i className="bx bx-link-external" aria-hidden="true"></i>
                                </a>}
              
                        </SwiperSlide>;
      })}
            </Swiper>
        </section>;
};
export default Testimonials;
