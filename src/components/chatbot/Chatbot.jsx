import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import "./chatbot.css";
import Smiley from "./Smiley";
import useDotMotion from "./useDotMotion";

const introKey = "portfolio-chat-intro";
const greetings = ["Hi there!", "Got an idea?", "Need help?", "Let's chat!", "Questions?"];

function shouldPlayIntro() {
    try {
        return !sessionStorage.getItem(introKey);
    } catch {
        return true;
    }
}

const Chatbot = () => {
    const { t, i18n } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);
    const [draft, setDraft] = useState("");
    const [messages, setMessages] = useState([]);
    const launcher = useRef(null);
    const input = useRef(null);
    const history = useRef(null);
    const characterRoot = useRef(null);
    const [isWriting, setIsWriting] = useState(false);
    const [intro, setIntro] = useState(shouldPlayIntro);
    const [tip, setTip] = useState(null);
    const [greetingIndex, setGreetingIndex] = useState(0);
    const showTip = !!tip && !isOpen;
    const finishIntro = useCallback(() => {
        setIntro(false);
        setTip((current) => current ?? "auto");
    }, []);
    const model = useDotMotion(characterRoot, isOpen, intro, finishIntro);
    // Move the same WebGL canvas between the launcher and the chat header.
    const mountPortrait = useCallback((host) => {
        if (!host || !model) return;
        host.appendChild(model.canvas);
        model.setCompact(isOpen);
    }, [model, isOpen]);

    useEffect(() => {
        if (!intro) return;
        try {
            sessionStorage.setItem(introKey, "seen");
        } catch {
            // Storage can be disabled. Keep the intro limited to this mount.
        }
    }, [intro]);

    useEffect(() => {
        if (isOpen || intro || tip === "manual") return;
        let timer;
        const schedule = () => {
            clearTimeout(timer);
            if (document.hidden) {
                setTip(null);
                return;
            }
            if (tip === "auto") {
                timer = setTimeout(() => setTip(null), 4000);
            } else {
                timer = setTimeout(() => {
                    setGreetingIndex((index) => (index + 1) % greetings.length);
                    setTip("auto");
                }, 9000 + Math.random() * 6000);
            }
        };
        schedule();
        document.addEventListener("visibilitychange", schedule);
        return () => {
            clearTimeout(timer);
            document.removeEventListener("visibilitychange", schedule);
        };
    }, [intro, isOpen, tip]);

    useEffect(() => {
        const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
        let frame = 0;
        const resetGaze = () => {
            cancelAnimationFrame(frame);
            // Keep the eye contours aligned by moving down one pixel in the avatar.
            model?.look(0, isWriting && !motionPreference.matches ? 2 : 0);
            characterRoot.current?.style.setProperty("--gaze-x", "0px");
            characterRoot.current?.style.setProperty("--gaze-y", "0px");
        };
        const followPointer = (event) => {
            if (event.pointerType === "touch" || isWriting || motionPreference.matches) return;
            cancelAnimationFrame(frame);
            frame = requestAnimationFrame(() => {
                const face = characterRoot.current?.querySelector(isOpen ? ".chatbot__avatar" : ".chatbot__launcher");
                if (!face) return;
                const bounds = face.getBoundingClientRect();
                const clamp = (value) => Math.max(-3, Math.min(3, value));
                const x = clamp((event.clientX - bounds.left - bounds.width / 2) / 100);
                const y = clamp((event.clientY - bounds.top - bounds.height / 2) / 100);
                if (model) model.look(x, y);
                else {
                    characterRoot.current.style.setProperty("--gaze-x", `${x}px`);
                    characterRoot.current.style.setProperty("--gaze-y", `${y}px`);
                }
            });
        };
        resetGaze();
        motionPreference.addEventListener("change", resetGaze);
        window.addEventListener("pointermove", followPointer, { passive: true });
        document.documentElement.addEventListener("pointerleave", resetGaze);
        return () => {
            cancelAnimationFrame(frame);
            motionPreference.removeEventListener("change", resetGaze);
            window.removeEventListener("pointermove", followPointer);
            document.documentElement.removeEventListener("pointerleave", resetGaze);
        };
    }, [isOpen, isWriting, model]);

    const closeChat = () => {
        setIsOpen(false);
        setIsWriting(false);
        requestAnimationFrame(() => {
            launcher.current?.focus();
            // Restoring focus should not pin the tooltip after the chat closes.
            setTip(null);
        });
    };

    useEffect(() => {
        if (isOpen) input.current?.focus();
    }, [isOpen]);

    // Fallback for browsers without native auto-sizing textareas.
    useLayoutEffect(() => {
        const field = input.current;
        if (!field || CSS.supports("field-sizing", "content")) return;
        const resize = () => {
            field.style.height = "auto";
            field.style.height = `${field.scrollHeight}px`;
        };
        resize();
        window.addEventListener("resize", resize);
        return () => window.removeEventListener("resize", resize);
    }, [draft, isOpen, i18n.resolvedLanguage]);

    useEffect(() => {
        if (history.current) history.current.scrollTop = history.current.scrollHeight;
    }, [messages, isOpen, i18n.resolvedLanguage]);

    const sendPreview = (event) => {
        event.preventDefault();
        const text = draft.trim();
        if (!text) return;
        setMessages((current) => [...current, { text }].slice(-20));
        setDraft("");
        input.current?.focus();
    };

    const handleComposerKey = (event) => {
        if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing || event.keyCode === 229) return;
        event.preventDefault();
        if (!event.repeat && draft.trim()) event.currentTarget.form.requestSubmit();
    };

    return (
        <div ref={characterRoot} className={`chatbot${isWriting ? " chatbot--writing" : ""}`}>
            <button
                type="button"
                className={`chatbot__launcher${isOpen ? " chatbot__launcher--open" : ""}`}
                ref={launcher}
                onClick={() => { setIntro(false); setTip(null); setIsOpen(true); }}
                onPointerEnter={() => setTip("manual")}
                onPointerLeave={() => setTip(null)}
                onFocus={() => setTip("manual")}
                onBlur={() => setTip(null)}
                onKeyDown={(event) => {
                    if (event.key === "Escape") { setIntro(false); setTip(null); }
                }}
                aria-label={showTip ? `${t(greetings[greetingIndex])} ${t("Open chat")}` : t("Open chat")}
                aria-expanded={isOpen}
                aria-controls={isOpen ? "portfolio-chat" : undefined}
                tabIndex={isOpen ? -1 : 0}
            >
                <span className="chatbot__character" ref={isOpen ? null : mountPortrait} aria-hidden="true">
                    {!model && <Smiley />}
                </span>
                <span aria-hidden="true" className={`chatbot__tip${showTip ? " chatbot__tip--visible" : ""}`}>
                    <span className="chatbot__thought-cloud">{t(greetings[greetingIndex])}</span>
                </span>
            </button>
            {isOpen && (
                <section
                    id="portfolio-chat"
                    className="chatbot__panel"
                    role="dialog"
                    aria-labelledby="chatbot-title"
                    onKeyDown={(event) => {
                        if (event.key === "Escape") {
                            event.stopPropagation();
                            closeChat();
                        }
                    }}
                >
                    <header className="chatbot__header">
                        <div className="chatbot__avatar" ref={mountPortrait} aria-hidden="true">
                            {!model && <Smiley />}
                        </div>
                        <div className="chatbot__heading">
                            <h2 id="chatbot-title">{t("Let's talk")}</h2>
                            <span>{t("Chat preview")}</span>
                        </div>
                        <button type="button" className="chatbot__close" onClick={closeChat} aria-label={t("Close chat")}>
                            <i className="uil uil-times" aria-hidden="true"></i>
                        </button>
                    </header>
                    <div className="chatbot__history" ref={history} role="log" aria-label={t("Conversation")} aria-live="polite" aria-relevant="additions">
                        <p className="chatbot__bubble chatbot__bubble--assistant">{t("Hello! How can I help you with your project?")}</p>
                        {messages.map(({ text }, index) => (
                            <div className="chatbot__exchange" key={index}>
                                <p className="chatbot__bubble chatbot__bubble--user" dir="auto">{text}</p>
                                <p className="chatbot__bubble chatbot__bubble--assistant">{t("Messaging will be available soon. You can reach me by email or WhatsApp in the meantime.")}</p>
                            </div>
                        ))}
                        {messages.length === 0 && (
                            <div className="chatbot__suggestions">
                                {["I'd like to discuss a project", "Tell me about your services"].map((suggestion) => (
                                    <button type="button" key={suggestion} onClick={() => { setDraft(t(suggestion)); input.current?.focus(); }}>{t(suggestion)}</button>
                                ))}
                            </div>
                        )}
                    </div>
                    <footer className="chatbot__footer">
                        <form className="chatbot__composer" onSubmit={sendPreview}>
                            <textarea
                                ref={input}
                                rows={1}
                                value={draft}
                                onChange={(event) => setDraft(event.target.value)}
                                onKeyDown={handleComposerKey}
                                onFocus={() => setIsWriting(true)}
                                onBlur={() => setIsWriting(false)}
                                maxLength={500}
                                placeholder={t("Type your message...")}
                                aria-label={t("Your message")}
                                dir={draft ? "auto" : i18n.dir()}
                            />
                            <button type="submit" disabled={!draft.trim()} aria-label={t("Send message")}>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                    <path d="M12 20V4M5 11l7-7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </button>
                        </form>
                        <p>{t("Preview only. Messages are not sent.")}</p>
                    </footer>
                </section>
            )}
        </div>
    );
};

export default Chatbot;
