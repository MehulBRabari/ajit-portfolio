import { Link } from "react-router-dom";
import Seo from "../Components/ui/Seo";
import Hero from "../Components/sections/Hero";
import Stats from "../Components/sections/Stats";
import Services from "../Components/sections/Services";
import Workflow from "../Components/sections/Workflow";
import ExperienceTimeline from "../Components/sections/ExperienceTimeline";
import SkillsGrid from "../Components/sections/SkillsGrid";
import CallToAction from "../Components/sections/CallToAction";
import SectionHeading from "../Components/ui/SectionHeading";
import ProjectCard from "../Components/ui/ProjectCard";
import Reveal from "../Components/ui/Reveal";
import { projects } from "../data/projects";

const Home = () => (
  <>
    <Seo />
    <Hero />
    <Stats />
    <Services />

    <section className="section" aria-labelledby="featured-title">
      <div className="container">
        <SectionHeading
          eyebrow="Projects"
          title={<span id="featured-title">Analytics and machine learning work</span>}
          action={<Link to="/projects" className="link-arrow">All projects</Link>}
        />
        <div className="grid grid--2">
          {projects.slice(0, 4).map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 80}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <Workflow />

    <section className="section" aria-labelledby="exp-title">
      <div className="container">
        <SectionHeading
          eyebrow="Experience"
          title={<span id="exp-title">Where I work</span>}
          action={<Link to="/experience" className="link-arrow">Full experience</Link>}
        />
        <ExperienceTimeline limit={2} />
      </div>
    </section>

    <section className="section" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading
          eyebrow="Skills"
          title={<span id="skills-title">Tools and techniques I use</span>}
          action={<Link to="/about" className="link-arrow">More about me</Link>}
        />
        <SkillsGrid />
      </div>
    </section>

    <CallToAction />
  </>
);

export default Home;
