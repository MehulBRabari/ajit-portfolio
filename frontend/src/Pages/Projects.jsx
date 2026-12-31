import { useSearchParams } from "react-router-dom";
import Seo from "../Components/ui/Seo";
import PageHeader from "../Components/ui/PageHeader";
import ProjectCard from "../Components/ui/ProjectCard";
import Reveal from "../Components/ui/Reveal";
import CallToAction from "../Components/sections/CallToAction";
import { projectCategories, projects } from "../data/projects";

const Projects = () => {
  // Filter lives in the URL (?category=Machine%20Learning) so it is shareable.
  const [params, setParams] = useSearchParams();
  const active = projectCategories.includes(params.get("category")) ? params.get("category") : "All";
  const list = active === "All" ? projects : projects.filter((p) => p.category === active);

  const select = (c) => setParams(c === "All" ? {} : { category: c }, { replace: true });

  return (
    <>
      <Seo
        title="Projects"
        description="Data analytics and machine learning projects by Ajit Kumar Yadav."
      />
      <PageHeader
        eyebrow="Portfolio"
        title="Projects"
        text="Data analytics and machine learning projects. Open one to see the details."
      />

      <section className="section section--flush-top">
        <div className="container">
          <div className="filter-bar" role="toolbar" aria-label="Filter projects by category">
            {projectCategories.map((c) => {
              const count = c === "All" ? projects.length : projects.filter((p) => p.category === c).length;
              return (
                <button
                  key={c}
                  type="button"
                  className={`chip ${active === c ? "is-active" : ""}`}
                  aria-pressed={active === c}
                  onClick={() => select(c)}
                >
                  {c} <span className="chip__count">{count}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid--2" aria-live="polite">
            {list.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 70}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
};

export default Projects;
