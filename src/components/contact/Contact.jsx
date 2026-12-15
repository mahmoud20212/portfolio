import { useTranslation } from "react-i18next";
import { useEffect, useRef, useState } from "react";
import { validateContact } from "./validation";
import "./contact.css";
const Contact = () => {
  const {
    t
  } = useTranslation();
  const [status, setStatus] = useState({
    type: "idle",
    message: ""
  });
  const sending = useRef(false);
  const alertDialog = useRef(null);
  const lastAttempt = useRef(0);
  useEffect(() => {
    if ((status.type === "success" || status.type === "error") && !alertDialog.current.open) {
      alertDialog.current.showModal();
    }
  }, [status]);
  const sendMessage = async event => {
    event.preventDefault();
    if (sending.current) return;
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      const invalidField = form.querySelector(":invalid");
      setStatus({
        type: "error",
        message: invalidField?.validity.typeMismatch ? "Please enter a valid email address." : "Please enter your name, email address, and project details."
      });
      invalidField?.focus();
      return;
    }
    const fields = new FormData(form);
    const name = fields.get("name").trim();
    const email = fields.get("email").trim();
    const project = fields.get("project").trim();
    const validationError = validateContact({
      name,
      email,
      project
    });
    if (validationError) {
      setStatus({
        type: "error",
        message: validationError
      });
      return;
    }
    let previousAttempt = lastAttempt.current;
    try {
      const saved = Number(localStorage.getItem("portfolio-contact-last-attempt"));
      if (Number.isFinite(saved) && saved > 0 && saved <= Date.now()) {
        previousAttempt = Math.max(previousAttempt, saved);
      }
    } catch {/* Storage may be disabled; retain the in-memory limit. */}
    const remaining = Math.ceil((60000 - (Date.now() - previousAttempt)) / 1000);
    if (remaining > 0) {
      setStatus({
        type: "error",
        message: t("Please wait {{seconds}} seconds before sending another message.", {
          seconds: remaining
        })
      });
      return;
    }
    lastAttempt.current = Date.now();
    try {
      localStorage.setItem("portfolio-contact-last-attempt", String(lastAttempt.current));
    } catch {/* Submission still works when storage is unavailable. */}
    sending.current = true;
    setStatus({
      type: "sending",
      message: "Sending your message..."
    });
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch("https://formsubmit.co/ajax/mahmoudouda.it@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        signal: controller.signal,
        body: JSON.stringify({
          name,
          email,
          message: project,
          _subject: "New project inquiry from your portfolio",
          _template: "table",
          _url: window.location.origin + window.location.pathname
        })
      });
      const result = await response.json();
      if (!response.ok || result.success !== true && result.success !== "true") {
        if (/activat|confirm/i.test(result.message || "")) {
          setStatus({
            type: "error",
            message: "The contact form is awaiting activation. Please contact me by email or WhatsApp in the meantime."
          });
          return;
        }
        setStatus({
          type: "error",
          message: typeof result.message === "string" && result.message ? result.message : "The email service could not accept your message. Please try again or contact me directly."
        });
        return;
      }
      form.reset();
      setStatus({
        type: "success",
        message: "Thank you! Your message has been submitted. I will get back to you soon."
      });
    } catch {
      setStatus({
        type: "error",
        message: "Your message could not be confirmed. Please try again or contact me by email or WhatsApp."
      });
    } finally {
      clearTimeout(timeout);
      sending.current = false;
    }
  };
  return <section className="contact section">
            <h2 className="section__title">{t("Get in touch")}</h2>
            <span className="section__subtitle">{t("Contact Me")}</span>
            <div className="contact__container container grid">
                <div className="contact__content">
                    <h3 className="contact__title">{t("Talk to me")}</h3>
                    <div className="contact__info">
                        <div className="contact__card">
                            <i className="bx bx-mail-send contact__card-icon"></i>

                            <h3 className="contact__card-title">{t("Email")}</h3>
                            <span className="contact__card-data">mahmoudouda.it@gmail.com</span>
                            <a href="mailto:mahmoudouda.it@gmail.com" className="contact__button">{t("Write me")}

                <i className="bx bx-right-arrow-alt contact__button-icon"></i>
                            </a>
                        </div>
                    </div>
                </div>
                <div className="contact__content">
                    <h3 className="contact__title">{t("Write me your project")}</h3>
                    <form className="contact__form" action="https://formsubmit.co/mahmoudouda.it@gmail.com" method="POST" noValidate onSubmit={sendMessage} aria-busy={status.type === "sending"}>
                        <div className="contact__form-div">
                            <label className="contact__form-tag" htmlFor="contact-name">{t("Name")}</label>
                            <input id="contact-name" required maxLength={100} autoComplete="name" readOnly={status.type === "sending"} type="text" name="name" className="contact__form-input" placeholder={t("Insert your name")} />
              
                        </div>
                        <div className="contact__form-div">
                            <label className="contact__form-tag" htmlFor="contact-email">{t("Email")}</label>
                            <input id="contact-email" required maxLength={254} autoComplete="email" readOnly={status.type === "sending"} type="email" name="email" className="contact__form-input" placeholder={t("Insert your email")} />
              
                        </div>
                        <div className="contact__form-div contact__form-area">
                            <label className="contact__form-tag" htmlFor="contact-project">{t("Project")}</label>
                            <textarea id="contact-project" required maxLength={5000} readOnly={status.type === "sending"} cols="30" rows="10" name="project" className="contact__form-input" placeholder={t("Write your project")}>
              </textarea>
                        </div>
                        <button type="submit" className="button button--flex" disabled={status.type === "sending"}>
                            {status.type === "sending" ? t("Sending...") : t("Send Message")}
                            <svg className="button__icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none">
                
                                <path d="M14.2199 21.9352C13.0399 21.9352 11.3699 21.1052 10.0499 17.1352L9.32988 14.9752L7.16988 14.2552C3.20988 12.9352 2.37988 11.2652 2.37988 10.0852C2.37988 8.91525 3.20988 7.23525 7.16988 5.90525L15.6599 3.07525C17.7799 2.36525 19.5499 2.57525 20.6399 3.65525C21.7299 4.73525 21.9399 6.51525 21.2299 8.63525L18.3999 17.1252C17.0699 21.1052 15.3999 21.9352 14.2199 21.9352ZM7.63988 7.33525C4.85988 8.26525 3.86988 9.36525 3.86988 10.0852C3.86988 10.8052 4.85988 11.9052 7.63988 12.8252L10.1599 13.6652C10.3799 13.7352 10.5599 13.9152 10.6299 14.1352L11.4699 16.6552C12.3899 19.4352 13.4999 20.4252 14.2199 20.4252C14.9399 20.4252 16.0399 19.4352 16.9699 16.6552L19.7999 8.16525C20.3099 6.62525 20.2199 5.36525 19.5699 4.71525C18.9199 4.06525 17.6599 3.98525 16.1299 4.49525L7.63988 7.33525Z" fill="var(--container-color)">
                </path>
                                <path d="M10.11 14.7052C9.92005 14.7052 9.73005 14.6352 9.58005 14.4852C9.29005 14.1952 9.29005 13.7152 9.58005 13.4252L13.16 9.83518C13.45 9.54518 13.93 9.54518 14.22 9.83518C14.51 10.1252 14.51 10.6052 14.22 10.8952L10.64 14.4852C10.5 14.6352 10.3 14.7052 10.11 14.7052Z" fill="var(--container-color)">
                </path>
                            </svg>
                        </button>
                    </form>
                </div>
            </div>
            <dialog ref={alertDialog} className={`contact__alert contact__alert--${status.type}`} aria-labelledby="contact-alert-title" aria-describedby="contact-alert-message">
                <div className="contact__alert-icon" aria-hidden="true">
                    <i className={status.type === "success" ? "bx bx-check-circle" : "bx bx-error-circle"}></i>
                </div>
                <h3 id="contact-alert-title">{status.type === "success" ? t("Message submitted") : t("Unable to send")}</h3>
                <p id="contact-alert-message">{t(status.message)}</p>
                <form method="dialog">
                    <button type="submit" className="button contact__alert-close">{status.type === "success" ? t("Done") : t("Got it")}</button>
                </form>
            </dialog>
        </section>;
};
export default Contact;
