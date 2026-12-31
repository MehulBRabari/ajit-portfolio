import { experience } from "../../data/experience";
import { profile } from "../../data/profile";
import { projects } from "../../data/projects";
import { skillGroups } from "../../data/skills";
import { experienceYears } from "../../utils/date";
import Reveal from "../ui/Reveal";

/** Every number is computed from the data files. */
const stats = [
  { value: `${experienceYears(profile.careerStart)}+`, label: "Years of experience" },
  { value: experience.length, label: "Data & training roles" },
  { value: projects.length, label: "Projects" },
  { value: skillGroups.reduce((n, g) => n + g.skills.length, 0), label: "Tools & techniques" },
];

const Stats = () => (
  <section className="stats-strip" aria-label="Highlights">
    <div className="container">
      <Reveal className="stats-strip__grid">
        {stats.map((s) => (
          <div key={s.label} className="stat">
            <span className="stat__value">{s.value}</span>
            <span className="stat__label">{s.label}</span>
          </div>
        ))}
      </Reveal>
    </div>
  </section>
);

export default Stats;
