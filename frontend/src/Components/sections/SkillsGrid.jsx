import { skillGroups } from "../../data/skills";
import Reveal from "../ui/Reveal";
import TechIcon from "../ui/TechIcon";

const SkillsGrid = () => (
    <div className="grid grid--2 skills-grid">
      {skillGroups.map((g, i) => (
        <Reveal key={g.title} delay={(i % 2) * 70} className={`card skill-group ${g.featured ? "skill-group--featured" : ""}`}>
          <div className="skill-group__head">
            <span className="icon-tile icon-tile--sm"><i className={`bi ${g.icon}`} aria-hidden="true" /></span>
            <div>
              <h3 className="skill-group__title">{g.title}</h3>
              <p className="skill-group__blurb">{g.blurb}</p>
            </div>
          </div>
          <ul className="skill-chips">
            {g.skills.map((s) => (
              <li key={s.name} className="skill-chip">
                <TechIcon skill={s} size={22} />
                <span>{s.name}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
);

export default SkillsGrid;
