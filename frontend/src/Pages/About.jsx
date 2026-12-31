import Seo from "../Components/ui/Seo";
import PageHeader from "../Components/ui/PageHeader";
import SectionHeading from "../Components/ui/SectionHeading";
import Reveal from "../Components/ui/Reveal";
import SkillsGrid from "../Components/sections/SkillsGrid";
import Education from "../Components/sections/Education";
import CallToAction from "../Components/sections/CallToAction";
import { profile } from "../data/profile";
import { formatDuration, monthsBetween } from "../utils/date";

const facts = [
  { label: "Role", value: profile.title },
  { label: "Experience", value: formatDuration(monthsBetween(profile.careerStart, null)) },
  { label: "Education", value: "B.Tech CSE (AI & ML)" },
  { label: "Location", value: profile.location },
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
];

const About = () => (
  <>
    <Seo title="About" description={`About ${profile.name}: background, skills and education in data analytics, AI and machine learning.`} />
    <PageHeader
      eyebrow="About me"
      title="I work with data and teach others to use it"
      crumb={{ current: "About" }}
      text="My background, my skills and what I want to do next."
    />

    <section className="section section--flush-top">
      <div className="container about">
        <Reveal className="about__media">
          <div className="about__photo">
            {profile.avatar ? (
              <img src={profile.avatar} alt={profile.name} width="480" height="480" />
            ) : (
              <div className="monogram" aria-hidden="true">{profile.initials}</div>
            )}
          </div>
          <dl className="card fact-list">
            {facts.map((f) => (
              <div key={f.label} className="fact-list__row">
                <dt>{f.label}</dt>
                <dd>{f.href ? <a href={f.href}>{f.value}</a> : f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal className="about__body prose" delay={80}>
          <p className="lead">
            I&apos;m {profile.name}, a Data Science and Data Analytics professional with experience in training and
            mentoring students in Python, SQL, Excel, Power BI and Machine Learning.
          </p>
          <p>
            I currently train students at NIIT Foundations, Ahmedabad, using practical examples and real-world
            projects. Before that I worked at GaadiGlow Service Pvt Ltd, where I maintained customer, vehicle and
            booking data and prepared daily and monthly business reports with Excel, SQL and Python.
          </p>
          <p>
            My skills cover data analysis, data visualization and statistical concepts, with a strong understanding of
            NumPy, Pandas, Matplotlib and Seaborn. I started with an internship at Effling Kid&apos;s, analysing
            student learning data from an online platform.
          </p>
          <p>
            I am passionate about using AI, Machine Learning and Generative AI to solve real-world problems while
            helping students build industry-relevant skills. I want to keep growing in Data Science, AI and
            analytics-driven roles.
          </p>
        </Reveal>
      </div>
    </section>

    <section className="section" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading eyebrow="Skills" title={<span id="skills-title">Tools and techniques I use</span>} />
        <SkillsGrid />
      </div>
    </section>

    <section className="section" aria-labelledby="edu-title">
      <div className="container">
        <SectionHeading eyebrow="Education" title={<span id="edu-title">Academic background</span>} />
        <Education />
      </div>
    </section>

    <CallToAction />
  </>
);

export default About;
