import { experience } from "../../data/experience";
import { formatDuration, formatYM, monthsBetween } from "../../utils/date";
import Reveal from "../ui/Reveal";

const ExperienceTimeline = ({ limit }) => {
  const items = limit ? experience.slice(0, limit) : experience;

  return (
    <ol className="timeline">
      {items.map((job, i) => {
        const current = !job.end;
        return (
          <Reveal as="li" key={`${job.company}-${job.start}`} delay={i * 80} className="timeline__item">
            <span className={`timeline__dot ${current ? "is-current" : ""}`} aria-hidden="true" />
            <article className="card exp-card">
              <header className="exp-card__head">
                <div>
                  <h3 className="exp-card__role">{job.role}</h3>
                  <p className="exp-card__company">
                    {job.company}
                  </p>
                </div>
                <div className="exp-card__meta">
                  <span className={`badge ${current ? "badge--live" : ""}`}>
                    {current && <span className="dot" />}
                    {formatYM(job.start)} – {formatYM(job.end)}
                  </span>
                  <span className="exp-card__duration">
                    {[job.duration || formatDuration(monthsBetween(job.start, job.end)), job.location].filter(Boolean).join(" · ")}
                  </span>
                </div>
              </header>

              <p className="exp-card__summary">{job.summary}</p>

              <ul className="check-list">
                {job.responsibilities.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>

              <ul className="tag-list">
                {job.tech.map((t) => <li key={t} className="tag">{t}</li>)}
              </ul>
            </article>
          </Reveal>
        );
      })}
    </ol>
  );
};

export default ExperienceTimeline;
