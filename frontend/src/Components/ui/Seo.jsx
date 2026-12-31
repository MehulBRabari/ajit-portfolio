import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { profile } from "../../data/profile";

const setMeta = (attr, key, content) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
};

/**
 * Per-page <title>, description, canonical and Open Graph tags.
 * Usage: <Seo title="Projects" description="..." />
 */
const Seo = ({ title, description = profile.site.description, image }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${profile.name}`
      : `${profile.name} — ${profile.title}`;
    const base = profile.site.url || window.location.origin;
    const url = `${base}${pathname === "/" ? "" : pathname}`;

    document.title = fullTitle;
    setMeta("name", "description", description);
    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", description);
    setMeta("property", "og:url", url);
    if (image) setMeta("property", "og:image", `${base}${image}`);
    setMeta("name", "twitter:title", fullTitle);
    setMeta("name", "twitter:description", description);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = url;
  }, [title, description, image, pathname]);

  return null;
};

export default Seo;
