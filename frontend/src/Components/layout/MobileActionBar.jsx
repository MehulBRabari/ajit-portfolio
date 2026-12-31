import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { contactLink, profile } from "../../data/profile";

// Hide after scrolling down this far; show again when back above SHOW_ABOVE.
// The gap between the two stops the bar flickering around one point.
const HIDE_AFTER = 400;
const SHOW_ABOVE = 300;

/**
 * Sticky bottom bar on phones: one-tap Email, Call and "Let's talk" (form).
 * Visible when the page opens, slides away once the visitor has scrolled a
 * bit, and returns near the top. While it's hidden, a compact "Let's talk"
 * button shows in the header instead (see body.mobile-bar-hidden in CSS).
 * Hidden on desktop (CSS) and on the Contact page itself.
 */
const MobileActionBar = () => {
  const { pathname } = useLocation();
  const [hidden, setHidden] = useState(() => window.scrollY > HIDE_AFTER);
  const onContact = pathname === "/contact";

  useEffect(() => {
    if (onContact) return;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden((was) => (was ? y > SHOW_ABOVE : y > HIDE_AFTER));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onContact, pathname]);

  // Lets the header and back-to-top button react to the bar's state.
  useEffect(() => {
    document.body.classList.toggle("mobile-bar-hidden", hidden && !onContact);
    return () => document.body.classList.remove("mobile-bar-hidden");
  }, [hidden, onContact]);

  if (onContact) return null;

  return (
    <nav className={`mobile-bar ${hidden ? "is-hidden" : ""}`} aria-label="Quick contact" aria-hidden={hidden}>
      <a href={`mailto:${profile.email}`} className="mobile-bar__icon" aria-label="Email me" tabIndex={hidden ? -1 : 0}>
        <i className="bi bi-envelope" aria-hidden="true" />
        <span>Email</span>
      </a>
      <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="mobile-bar__icon" aria-label="Call me" tabIndex={hidden ? -1 : 0}>
        <i className="bi bi-telephone" aria-hidden="true" />
        <span>Call</span>
      </a>
      <Link to={contactLink()} className="btn btn--primary mobile-bar__cta" tabIndex={hidden ? -1 : 0}>
        <i className="bi bi-chat-dots" aria-hidden="true" /> Let&apos;s talk
      </Link>
    </nav>
  );
};

export default MobileActionBar;
