import { services } from "../../data/services";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

const Services = () => (
  <section className="section" aria-labelledby="services-title">
    <div className="container">
      <SectionHeading
        eyebrow="What I do"
        title={<span id="services-title">Data, models and teaching</span>}
        text="I analyse data, build models and dashboards, and help students learn the same skills."
      />
      <div className="grid grid--3">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={(i % 3) * 70} className="card service-card">
            <span className="icon-tile"><i className={`bi ${s.icon}`} aria-hidden="true" /></span>
            <h3 className="service-card__title">{s.title}</h3>
            <p className="service-card__text">{s.text}</p>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
