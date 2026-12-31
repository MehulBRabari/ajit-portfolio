import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import api, { wakeBackend } from "../../api/client";
import { profile } from "../../data/profile";

const INQUIRY_TYPES = [
  { value: "job", label: "Job opportunity", icon: "bi-briefcase" },
  { value: "training", label: "Training", icon: "bi-mortarboard" },
  { value: "collaboration", label: "Collaboration", icon: "bi-people" },
  { value: "other", label: "Just saying hi", icon: "bi-chat-dots" },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LIMITS = { name: 80, email: 120, subject: 120, message: 2000 };

const validate = (v) => {
  const e = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.subject.trim().length < 3) e.subject = "Subject should be at least 3 characters.";
  if (v.message.trim().length < 20) e.message = "Message should be at least 20 characters.";
  return e;
};

const Field = ({ id, label, error, children, hint, className = "" }) => (
  <div className={`field ${className} ${error ? "field--error" : ""}`}>
    <label htmlFor={id} className="field__label">{label}</label>
    {children}
    {error ? (
      <p id={`${id}-error`} className="field__error" role="alert">{error}</p>
    ) : hint ? (
      <p className="field__hint">{hint}</p>
    ) : null}
  </div>
);

const initialValues = (params) => {
  const type = INQUIRY_TYPES.some((t) => t.value === params.get("type")) ? params.get("type") : "job";
  return {
    inquiryType: type,
    name: "",
    email: "",
    subject: "",
    message: "",
  };
};

/**
 * Contact form → POST {VITE_BACKEND_URL}/contact (portfolio-backend).
 * The backend may be asleep (Render free plan), so we wake it when the
 * form mounts and allow a long timeout with a friendly "waking up" message.
 */
const ContactForm = () => {
  const [params] = useSearchParams();
  const [values, setValues] = useState(() => initialValues(params));
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [slow, setSlow] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const slowTimer = useRef(null);

  useEffect(() => {
    wakeBackend();
    return () => clearTimeout(slowTimer.current);
  }, []);

  const update = (name, value) => {
    const next = { ...values, [name]: LIMITS[name] ? value.slice(0, LIMITS[name]) : value };
    setValues(next);
    if (touched[name]) setErrors(validate(next));
  };

  const onChange = (e) => update(e.target.name, e.target.value);

  const onBlur = (e) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
    setErrors(validate(values));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(errs).length) {
      document.getElementById(`cf-${Object.keys(errs)[0]}`)?.focus();
      return;
    }

    setStatus("sending");
    slowTimer.current = setTimeout(() => setSlow(true), 6000);
    try {
      const payload = {
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject.trim(),
        message: values.message.trim(),
        inquiryType: values.inquiryType,
        company: honeypot,
      };
      const res = await api.post("/contact", payload);
      if (res.data?.success === false) throw new Error(res.data?.message);
      toast.success("Thanks! Your message has been sent.");
      setStatus("sent");
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        (err.code === "ECONNABORTED" ? "The server took too long to respond." : "Couldn't send your message.");
      toast.error(/email me/i.test(msg) ? msg : `${msg} Please email me directly.`);
      setStatus("error");
    } finally {
      clearTimeout(slowTimer.current);
      setSlow(false);
    }
  };

  const reset = () => {
    setValues(initialValues(new URLSearchParams()));
    setTouched({});
    setErrors({});
    setStatus("idle");
  };

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(values.subject || "Hello Ajit")}&body=${encodeURIComponent(values.message)}`;
  const aria = (name) => ({
    "aria-invalid": Boolean(touched[name] && errors[name]),
    "aria-describedby": touched[name] && errors[name] ? `cf-${name}-error` : undefined,
  });

  if (status === "sent") {
    return (
      <div id="contact-form" className="card form-card form-success" role="status">
        <span className="icon-tile"><i className="bi bi-check2-circle" aria-hidden="true" /></span>
        <h2 className="form-success__title">Message sent</h2>
        <p className="muted">
          Thanks for reaching out{values.name ? `, ${values.name.split(" ")[0]}` : ""} — I&apos;ll reply to{" "}
          <strong>{values.email}</strong> as soon as possible.
        </p>
        <button type="button" className="btn btn--secondary" onClick={reset}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form id="contact-form" className="card form-card" onSubmit={onSubmit} noValidate aria-labelledby="contact-form-title">
      <h2 id="contact-form-title" className="form-card__title">Send a message</h2>

      <fieldset className="type-picker">
        <legend className="field__label">What&apos;s this about?</legend>
        <div className="type-picker__options">
          {INQUIRY_TYPES.map((t) => (
            <label key={t.value} className={`type-option ${values.inquiryType === t.value ? "is-active" : ""}`}>
              <input
                type="radio"
                name="inquiryType"
                value={t.value}
                checked={values.inquiryType === t.value}
                onChange={onChange}
              />
              <i className={`bi ${t.icon}`} aria-hidden="true" />
              <span>{t.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="form-grid">
        <Field id="cf-name" label="Your name" error={touched.name && errors.name}>
          <input id="cf-name" name="name" type="text" autoComplete="name" className="input" value={values.name} onChange={onChange} onBlur={onBlur} {...aria("name")} />
        </Field>
        <Field id="cf-email" label="Email address" error={touched.email && errors.email}>
          <input id="cf-email" name="email" type="email" autoComplete="email" inputMode="email" className="input" value={values.email} onChange={onChange} onBlur={onBlur} {...aria("email")} />
        </Field>

        <Field id="cf-subject" label="Subject" error={touched.subject && errors.subject} className="span-2">
          <input id="cf-subject" name="subject" type="text" className="input" value={values.subject} onChange={onChange} onBlur={onBlur} {...aria("subject")} />
        </Field>
        <Field
          id="cf-message"
          label={"Message"}
          error={touched.message && errors.message}
          hint={`${values.message.length}/${LIMITS.message}`}
          className="span-2"
        >
          <textarea
            id="cf-message"
            name="message"
            rows={6}
            className="input input--area"
            value={values.message}
            onChange={onChange}
            onBlur={onBlur}
            {...aria("message")}
          />
        </Field>

        {/* Honeypot — hidden from humans */}
        <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hp" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} aria-hidden="true" />
      </div>

      <div className="form-card__footer">
        <button type="submit" className="btn btn--primary" disabled={status === "sending"}>
          {status === "sending" ? (
            <><span className="spinner spinner--sm" aria-hidden="true" /> Sending…</>
          ) : (
            <>Send message <i className="bi bi-send" aria-hidden="true" /></>
          )}
        </button>
        {slow && (
          <p className="form-card__note" role="status">
            Waking up the server — this can take up to a minute the first time…
          </p>
        )}
        {status === "error" && (
          <a href={mailto} className="link-arrow">Email me instead</a>
        )}
      </div>
    </form>
  );
};

export default ContactForm;
