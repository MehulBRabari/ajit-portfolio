import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { contactLink, navLinks, profile, socials } from "../../data/profile";

const linkClass = (base) => ({ isActive }) => `${base} ${isActive ? "is-active" : ""}`;

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const closeBtn = useRef(null);
  const toggleBtn = useRef(null);

  // Close the drawer on navigation (adjusting state during render,
  // per React docs, instead of an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the drawer is open: lock page scroll, close on Escape, move focus
  // into the drawer; on close, return focus to the menu button.
  useEffect(() => {
    if (!open) return;
    document.body.classList.add("no-scroll");
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const toggle = toggleBtn.current;
    const t = setTimeout(() => closeBtn.current?.focus(), 50);
    return () => {
      clearTimeout(t);
      document.body.classList.remove("no-scroll");
      window.removeEventListener("keydown", onKey);
      toggle?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <header className={`navbar ${scrolled ? "navbar--solid" : ""}`}>
        <div className="container navbar__inner">
          <Link to="/" className="brand" aria-label={`${profile.name} — home`}>
            <span className="brand__mark">{profile.initials}</span>
            <span className="brand__name">{profile.name}</span>
          </Link>

          {/* Desktop navigation */}
          <nav className="nav" aria-label="Primary">
            <ul className="nav__list">
              {navLinks.map((l) => (
                <li key={l.to}>
                  <NavLink to={l.to} end={l.to === "/"} className={linkClass("nav__link")}>
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="nav__cta">
              <a href={profile.resume.url} download={profile.resume.fileName} className="btn btn--sm btn--ghost">
                <i className="bi bi-download" aria-hidden="true" /> Resume
              </a>
              <Link to={contactLink()} className="btn btn--sm btn--primary">
                Let&apos;s talk
              </Link>
            </div>
          </nav>

          {/* Phones/tablets: quick "Let's talk" next to the menu button */}
          {pathname !== "/contact" && (
            <Link to={contactLink()} className="btn btn--sm btn--primary navbar__quick">
              <i className="bi bi-chat-dots" aria-hidden="true" /> Let&apos;s talk
            </Link>
          )}

          <button
            ref={toggleBtn}
            type="button"
            className="nav-toggle"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-drawer"
            onClick={() => setOpen(true)}
          >
            <span /><span /><span />
          </button>
        </div>
      </header>

      {/* Mobile drawer — rendered outside the header so the header's blur
          effect can never clip it on phone browsers (iOS Safari). */}
      <div className={`drawer-overlay ${open ? "is-open" : ""}`} onClick={() => setOpen(false)} aria-hidden="true" />
      <aside
        id="mobile-drawer"
        className={`drawer ${open ? "is-open" : ""}`}
        aria-label="Menu"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="drawer__head">
          <Link to="/" className="brand">
            <span className="brand__mark">{profile.initials}</span>
            <span className="brand__name">{profile.name}</span>
          </Link>
          <button ref={closeBtn} type="button" className="drawer__close" aria-label="Close menu" onClick={() => setOpen(false)}>
            <i className="bi bi-x-lg" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile">
          <ul className="drawer__list">
            {navLinks.map((l, i) => (
              <li key={l.to} style={{ "--i": i }}>
                <NavLink to={l.to} end={l.to === "/"} className={linkClass("drawer__link")}>
                  <i className={`bi ${l.icon}`} aria-hidden="true" />
                  <span>{l.label}</span>
                  <i className="bi bi-chevron-right drawer__chev" aria-hidden="true" />
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="drawer__foot">
          <Link to={contactLink()} className="btn btn--primary">
            <i className="bi bi-chat-dots" aria-hidden="true" /> Let&apos;s talk
          </Link>
          <a href={profile.resume.url} download={profile.resume.fileName} className="btn btn--secondary">
            <i className="bi bi-download" aria-hidden="true" /> Download Resume
          </a>
          <ul className="social-list drawer__social">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.url}
                  className="icon-btn"
                  aria-label={s.label}
                  {...(s.url.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  <i className={`bi ${s.icon}`} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </>
  );
};

export default Navbar;
