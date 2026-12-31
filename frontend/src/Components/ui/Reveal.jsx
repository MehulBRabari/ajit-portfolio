import { useEffect, useRef, useState } from "react";

/**
 * Fades/slides children in once they scroll into view.
 * Lightweight replacement for AOS (no extra dependency).
 */
const Reveal = ({ as = "div", delay = 0, className = "", children, ...rest }) => {
  const Tag = as;
  const ref = useRef(null);
  // Old browsers without IntersectionObserver just show content immediately.
  const [visible, setVisible] = useState(() => !("IntersectionObserver" in window));

  useEffect(() => {
    const node = ref.current;
    if (!node || visible) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(node);

    // Safety net: anything already on screen at mount is shown on the next
    // frame, even if the observer is slow to report (some browsers/webviews).
    const raf = requestAnimationFrame(() => {
      const r = node.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) setVisible(true);
    });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [visible]);

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? "is-visible" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
