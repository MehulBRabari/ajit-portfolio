import { Suspense, useEffect, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar from "./Navbar";
import Footer from "./Footer";
import MobileActionBar from "./MobileActionBar";

const PageLoader = () => (
  <div className="page-loader" role="status" aria-live="polite">
    <span className="spinner" />
    <span className="sr-only">Loading…</span>
  </div>
);

const BackToTop = () => {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      className={`back-to-top ${show ? "is-visible" : ""}`}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
    >
      <i className="bi bi-arrow-up" />
    </button>
  );
};

const Layout = () => {
  const { pathname, hash } = useLocation();

  // Scroll to top on page change, or to #anchor if present. Pages are
  // lazy-loaded, so the anchor may appear a moment later — keep looking briefly.
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    let tries = 0;
    let timer;
    const find = () => {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (tries++ < 30) {
        timer = setTimeout(find, 100);
      }
    };
    find();
    return () => clearTimeout(timer);
  }, [pathname, hash]);

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <div className="bg-decor" aria-hidden="true" />
      <Navbar />
      <main id="main" className="main">
        <Suspense fallback={<PageLoader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <BackToTop />
      <MobileActionBar />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: "#12151c",
            color: "#eceef3",
            border: "1px solid rgba(255,255,255,0.1)",
          },
        }}
      />
    </>
  );
};

export default Layout;
