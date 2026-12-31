import Reveal from "./Reveal";

const SectionHeading = ({ eyebrow, title, text, align = "left", action }) => (
  <Reveal className={`section-heading section-heading--${align}`}>
    <div>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="section-title">{title}</h2>
      {text && <p className="section-text">{text}</p>}
    </div>
    {action && <div className="section-heading__action">{action}</div>}
  </Reveal>
);

export default SectionHeading;
