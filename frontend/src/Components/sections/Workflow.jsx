import { workflow } from "../../data/workflow";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

const Workflow = () => (
  <section className="section" aria-labelledby="workflow-title">
    <div className="container">
      <SectionHeading
        eyebrow="How I work"
        title={<span id="workflow-title">From raw data to a decision</span>}
        text="The steps I follow in a data project, and the tools I use at each one."
      />
      <ol className="pipeline">
        {workflow.map((step, i) => (
          <Reveal as="li" key={step.title} delay={(i % 3) * 70} className="pipeline__step">
            <div className="pipeline__head">
              <span className="pipeline__icon"><i className={`bi ${step.icon}`} aria-hidden="true" /></span>
              <span className="pipeline__num">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <h3 className="pipeline__title">{step.title}</h3>
            <p className="pipeline__text">{step.text}</p>
            <ul className="tag-list pipeline__tools" aria-label={`${step.title} tools`}>
              {step.tools.map((t) => <li key={t} className="tag">{t}</li>)}
            </ul>
          </Reveal>
        ))}
      </ol>
    </div>
  </section>
);

export default Workflow;
