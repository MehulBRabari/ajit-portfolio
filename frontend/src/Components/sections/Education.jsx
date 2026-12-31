import { education } from "../../data/experience";
import Reveal from "../ui/Reveal";

const Education = () => (
  <div className="grid grid--2">
    {education.map((e, i) => (
      <Reveal key={e.degree} delay={i * 80} className="card edu-card">
        <span className="icon-tile icon-tile--sm"><i className={`bi ${"bi-mortarboard"}`} aria-hidden="true" /></span>
        <div>
          <h3 className="edu-card__degree">{e.degree}</h3>
          <p className="edu-card__inst">{e.institute}</p>
          <p className="edu-card__meta">
            {e.note && <span className="badge">{e.note}</span>}
          </p>
        </div>
      </Reveal>
    ))}
  </div>
);

export default Education;
