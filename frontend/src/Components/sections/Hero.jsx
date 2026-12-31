import { Link } from "react-router-dom";
import { contactLink, profile, socials } from "../../data/profile";
import HeroVisual from "./HeroVisual";

const Hero = () => {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="container hero__inner">
        <div className="hero__copy">
          {profile.availability && (
            <p className="pill pill--status hero__anim" style={{ "--d": "0ms" }}>
              <span className="pulse" aria-hidden="true" />
              {profile.availability}
            </p>
          )}

          <p className="hero__hello hero__anim" style={{ "--d": "80ms" }}>Hi, I&apos;m</p>
          <h1 id="hero-title" className="hero__name hero__anim" style={{ "--d": "140ms" }}>
            {profile.name}
          </h1>
          <p className="hero__role hero__anim" style={{ "--d": "200ms" }}>
            <span className="text-gradient">{profile.title}</span>
            <span className="hero__role-sep" aria-hidden="true">/</span>
            <span className="hero__role-stack">{profile.stackLine}</span>
          </p>
          <p className="hero__intro hero__anim" style={{ "--d": "260ms" }}>{profile.intro}</p>

          <div className="hero__actions hero__anim" style={{ "--d": "320ms" }}>
            <Link to="/projects" className="btn btn--primary">
              View My Projects <i className="bi bi-arrow-right" aria-hidden="true" />
            </Link>
            <a href={profile.resume.url} download={profile.resume.fileName} className="btn btn--secondary">
              <i className="bi bi-download" aria-hidden="true" /> Download Resume
            </a>
            <Link to={contactLink()} className="btn btn--ghost">
              Contact Me
            </Link>
          </div>

          <ul className="social-list hero__anim" style={{ "--d": "380ms" }} aria-label="Social profiles">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.url}
                  className="icon-btn"
                  aria-label={s.label}
                  title={s.label}
                  {...(s.url.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  <i className={`bi ${s.icon}`} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
};

export default Hero;
