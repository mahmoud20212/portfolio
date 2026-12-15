import { useEffect, useState } from "react";

export default function useDeferredSections() {
    const [ready, setReady] = useState({});

    useEffect(() => {
        const sections = [...document.querySelectorAll("[data-deferred-section]")];
        const reveal = (id) => setReady((current) => current[id] ? current : { ...current, [id]: true });
        const revealHash = () => {
            const id = window.location.hash.slice(1);
            if (sections.some((section) => section.id === id)) reveal(id);
        };
        revealHash();
        window.addEventListener("hashchange", revealHash);

        if (!("IntersectionObserver" in window)) {
            sections.forEach((section) => {
                section.dataset.revealed = "true";
                reveal(section.id);
            });
            return () => window.removeEventListener("hashchange", revealHash);
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    reveal(entry.target.id);
                    observer.unobserve(entry.target);
                }
            });
        }, { rootMargin: "400px 0px" });
        const appearanceObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.dataset.revealed = "true";
                    appearanceObserver.unobserve(entry.target);
                }
            });
        }, { rootMargin: "0px 0px 60px 0px", threshold: 0 });
        sections.forEach((section) => observer.observe(section));
        sections.forEach((section) => appearanceObserver.observe(section));
        return () => {
            observer.disconnect();
            appearanceObserver.disconnect();
            window.removeEventListener("hashchange", revealHash);
        };
    }, []);

    return ready;
}
