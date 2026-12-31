import Seo from "../Components/ui/Seo";
import PageHeader from "../Components/ui/PageHeader";
import SectionHeading from "../Components/ui/SectionHeading";
import ExperienceTimeline from "../Components/sections/ExperienceTimeline";
import Education from "../Components/sections/Education";
import CallToAction from "../Components/sections/CallToAction";
import { profile } from "../data/profile";

const Experience = () => (
  <>
    <Seo
      title="Experience"
      description={`${profile.name}'s experience in data analytics and AI/ML training, plus education.`}
    />
    <PageHeader
      eyebrow="Experience"
      title="Professional journey"
      crumb={{ current: "Experience" }}
      text="Data analysis, reporting and training in AI and machine learning."
    >
      <div className="page-header__actions">
        <a href={profile.resume.url} download={profile.resume.fileName} className="btn btn--primary">
          <i className="bi bi-download" aria-hidden="true" /> Download Resume
        </a>
        <a href={profile.resume.url} target="_blank" rel="noopener noreferrer" className="btn btn--secondary">
          <i className="bi bi-file-earmark-text" aria-hidden="true" /> View PDF
        </a>
      </div>
    </PageHeader>

    <section className="section section--flush-top" aria-label="Work experience">
      <div className="container container--narrow">
        <ExperienceTimeline />
      </div>
    </section>

    <section className="section" aria-labelledby="edu-title">
      <div className="container container--narrow">
        <SectionHeading eyebrow="Education" title={<span id="edu-title">Academic background</span>} />
        <Education />
      </div>
    </section>

    <CallToAction />
  </>
);

export default Experience;
