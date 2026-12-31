import { Link } from "react-router-dom";
import { contactLink, profile } from "../../data/profile";
import Reveal from "../ui/Reveal";

const CallToAction = ({
  title = "Have a role or a training need in mind?",
  text = "I'm looking to grow in Data Science, AI and analytics roles. Send me a message and let's talk.",
  primary = { to: contactLink(), label: "Get in touch" },
}) => (
  <section className="section section--tight">
    <div className="container">
      <Reveal className="cta">
        <div>
          <h2 className="cta__title">{title}</h2>
          <p className="cta__text">{text}</p>
        </div>
        <div className="cta__actions">
          <Link to={primary.to} className="btn btn--primary">
            {primary.label} <i className="bi bi-arrow-right" aria-hidden="true" />
          </Link>
          <a href={profile.resume.url} download={profile.resume.fileName} className="btn btn--secondary">
            <i className="bi bi-download" aria-hidden="true" /> Resume
          </a>
        </div>
      </Reveal>
    </div>
  </section>
);

export default CallToAction;
