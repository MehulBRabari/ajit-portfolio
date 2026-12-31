/**
 * Project thumbnail. Uses the screenshot when available, otherwise renders a
 * branded cover (accent gradient + title + stack) so cards never look empty.
 */
const ProjectCover = ({ project, eager = false, className = "" }) => {
  const style = { "--accent-p": project.accent || "#2dd4bf" };

  if (project.image) {
    return (
      <div className={`project-cover ${className}`} style={style}>
        <img
          src={project.image}
          alt={`${project.title} — screenshot`}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
        />
      </div>
    );
  }

  return (
    <div className={`project-cover project-cover--generated ${className}`} style={style} role="img" aria-label={`${project.title} cover`}>
      <div className="project-cover__grid" aria-hidden="true" />
      <div className="project-cover__content" aria-hidden="true">
        <span className="project-cover__title">{project.title}</span>
        <span className="project-cover__stack">{project.tech.slice(0, 3).join("  ·  ")}</span>
      </div>
    </div>
  );
};

export default ProjectCover;
