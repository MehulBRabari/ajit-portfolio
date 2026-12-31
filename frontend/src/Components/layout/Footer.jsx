import { Link } from "react-router-dom";
import { navLinks, profile, socials } from "../../data/profile";

const Footer = () => (
  <footer className="footer">
    <div className="container footer__inner">
      <div className="footer__brand">
        <Link to="/" className="brand">
          <span className="brand__mark">{profile.initials}</span>
          <span className="brand__name">{profile.name}</span>
        </Link>
        <p className="footer__tagline">
          {profile.title} working with Python, SQL, Power BI and Machine Learning.
        </p>
        <ul className="social-list">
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

      <nav className="footer__col" aria-label="Footer">
        <h2 className="footer__heading">Navigate</h2>
        <ul>
          {navLinks.map((l) => (
            <li key={l.to}><Link to={l.to}>{l.label}</Link></li>
          ))}
        </ul>
      </nav>

      <div className="footer__col">
        <h2 className="footer__heading">Get in touch</h2>
        <ul>
          <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
          <li>{profile.location}</li>
          <li>
            <a href={profile.resume.url} download={profile.resume.fileName}>Download resume</a>
          </li>
        </ul>
      </div>
    </div>

    <div className="container footer__bottom">
      <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
      <p className="footer__built">Built with React &amp; Vite</p>
    </div>
  </footer>
);

export default Footer;
