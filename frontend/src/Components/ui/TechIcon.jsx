import { useState } from "react";
import { DEVICON_BASE } from "../../data/skills";

/** Brand logo from devicon, falling back to a Bootstrap Icon. */
const TechIcon = ({ skill, size = 28 }) => {
  const [failed, setFailed] = useState(false);

  if (!skill.icon || failed) {
    return (
      <i
        className={`bi ${skill.bi || "bi-code-slash"} tech-icon tech-icon--glyph`}
        style={{ fontSize: size * 0.85 }}
        aria-hidden="true"
      />
    );
  }

  return (
    <img
      src={`${DEVICON_BASE}/${skill.icon}.svg`}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      className={`tech-icon ${skill.invert ? "tech-icon--invert" : ""}`}
      onError={() => setFailed(true)}
    />
  );
};

export default TechIcon;
