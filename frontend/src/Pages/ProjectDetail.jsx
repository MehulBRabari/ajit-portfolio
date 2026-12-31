import { Link, Navigate, useParams } from "react-router-dom";
import Seo from "../Components/ui/Seo";
import PageHeader from "../Components/ui/PageHeader";
import ProjectCover from "../Components/ui/ProjectCover";
import Reveal from "../Components/ui/Reveal";
import CallToAction from "../Components/sections/CallToAction";
import { getProject, projects } from "../data/projects";

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = getProject(slug);

  if (!project) return <Navigate to="/404" replace />;

  const idx = projects.indexOf(project);
  const next = projects[(idx + 1) % projects.length];

  const meta = [
    { label: "Category", value: project.category },
  ];

  return (
    <>
      <Seo title={project.title} description={project.summary} image={project.image || undefined} />
      <PageHeader
        eyebrow={project.tagline}
        title={project.title}
        text={project.summary}
        crumb={{ to: "/projects", label: "Projects", current: project.title }}
      >
        <div className="page-header__actions">
          {project.links.live && (
            <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
              <i className="bi bi-box-arrow-up-right" aria-hidden="true" /> Live Demo
            </a>
          )}
          {project.links.github && (
            <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="btn btn--secondary">
              <i className="bi bi-github" aria-hidden="true" /> Source Code
            </a>
          )}
          <Link to="/projects" className="btn btn--ghost">
            <i className="bi bi-arrow-left" aria-hidden="true" /> All projects
          </Link>
        </div>
      </PageHeader>

      <section className="section section--flush-top">
        <div className="container">
          <Reveal className="detail-cover" style={{ "--accent-p": project.accent }}>
            <ProjectCover project={project} eager className="project-cover--large" />
          </Reveal>

          <div className="detail">
            <Reveal className="detail__main prose">
              <h2>Overview</h2>
              {project.description.map((para) => <p key={para}>{para}</p>)}

              <h2>Key features</h2>
              <ul className="check-list">
                {project.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
            </Reveal>

            <Reveal as="aside" className="detail__aside" delay={80}>
              <div className="card">
                                  <dl className="meta-list">
                    {meta.map((m) => (
                      <div key={m.label}>
                        <dt>{m.label}</dt>
                        <dd>{m.value}</dd>
                      </div>
                    ))}
                  </dl>
                <h3 className="detail__aside-title">Tech stack</h3>
                <ul className="tag-list">
                  {project.tech.map((t) => <li key={t} className="tag">{t}</li>)}
                </ul>
              </div>
            </Reveal>
          </div>

          <nav className="pager" aria-label="More projects">
            <Link to="/projects" className="card pager__link">
              <span className="muted"><i className="bi bi-arrow-left" aria-hidden="true" /> Back</span>
              <span className="pager__title">All projects</span>
            </Link>
            <Link to={`/projects/${next.slug}`} className="card pager__link pager__link--next">
              <span className="muted">Next <i className="bi bi-arrow-right" aria-hidden="true" /></span>
              <span className="pager__title">{next.title}</span>
            </Link>
          </nav>
        </div>
      </section>

      <CallToAction />
    </>
  );
};

export default ProjectDetail;
