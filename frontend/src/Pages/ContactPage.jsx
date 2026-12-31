import { useState } from "react";
import toast from "react-hot-toast";
import Seo from "../Components/ui/Seo";
import PageHeader from "../Components/ui/PageHeader";
import Reveal from "../Components/ui/Reveal";
import ContactForm from "../Components/sections/ContactForm";
import { profile, socials } from "../data/profile";

const ContactPage = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <>
      <Seo
        title="Contact"
        description={`Get in touch with ${profile.name} for roles, training or collaboration.`}
      />
      <PageHeader
        eyebrow="Contact"
        title="Let's talk"
        crumb={{ current: "Contact" }}
        text="Hiring, planning a training session or just want to connect? Send me a message."
      />

      <section className="section section--flush-top">
        <div className="container contact">
          <Reveal className="contact__info">
            <div className="card contact-item">
              <span className="icon-tile icon-tile--sm"><i className="bi bi-envelope" aria-hidden="true" /></span>
              <div className="contact-item__body">
                <p className="contact-item__label">Email</p>
                <a href={`mailto:${profile.email}`} className="contact-item__value">{profile.email}</a>
              </div>
              <button type="button" className="icon-btn" onClick={copyEmail} aria-label="Copy email address" title="Copy email">
                <i className={`bi ${copied ? "bi-check2" : "bi-copy"}`} />
              </button>
            </div>

            <div className="card contact-item">
              <span className="icon-tile icon-tile--sm"><i className="bi bi-telephone" aria-hidden="true" /></span>
              <div className="contact-item__body">
                <p className="contact-item__label">Phone</p>
                <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="contact-item__value">{profile.phone}</a>
              </div>
            </div>

            <div className="card contact-item">
              <span className="icon-tile icon-tile--sm"><i className="bi bi-geo-alt" aria-hidden="true" /></span>
              <div className="contact-item__body">
                <p className="contact-item__label">Location</p>
                <p className="contact-item__value">{profile.location}</p>
              </div>
            </div>

            <div className="card contact-socials">
              <p className="contact-item__label">Find me online</p>
              <ul>
                {socials.filter((s) => s.url.startsWith("http")).map((s) => (
                  <li key={s.label}>
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="social-row">
                      <i className={`bi ${s.icon}`} aria-hidden="true" />
                      <span>{s.label}</span>
                      <i className="bi bi-arrow-up-right social-row__arrow" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
