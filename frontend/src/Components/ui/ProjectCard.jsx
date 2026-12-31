import { Link } from "react-router-dom";
import ProjectCover from "./ProjectCover";

const ProjectCard = ({ project }) => {
  const { slug, title, tagline, summary, tech, links, category } = project;

  return (
    <article className="card project-card" style={{ "--accent-p": project.accent }}>
      <Link to={`/projects/${slug}`} className="project-card__media" aria-label={`View ${title} details`} tabIndex={-1}>
        <ProjectCover project={project} />
        <div className="project-card__badges">
          <span className="badge badge--glass">{category}</span>
        </div>
      </Link>

      <div className="project-card__body">
        <p className="project-card__tagline">{tagline}</p>
        <h3 className="project-card__title">
          <Link to={`/projects/${slug}`}>{title}</Link>
        </h3>
        <p className="project-card__summary">{summary}</p>

        <ul className="tag-list" aria-label="Technologies">
          {tech.slice(0, 5).map((t) => (
            <li key={t} className="tag">{t}</li>
          ))}
          {tech.length > 5 && <li className="tag tag--more">+{tech.length - 5}</li>}
        </ul>

        <div className="project-card__actions">
          <Link to={`/projects/${slug}`} className="btn btn--sm btn--secondary">
            View Project <i className="bi bi-arrow-right" aria-hidden="true" />
          </Link>
          {links.live && (
            <a href={links.live} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label={`${title} live demo`} title="Live demo">
              <i className="bi bi-box-arrow-up-right" />
            </a>
          )}
          {links.github && (
            <a href={links.github} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label={`${title} source code on GitHub`} title="Source code">
              <i className="bi bi-github" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
