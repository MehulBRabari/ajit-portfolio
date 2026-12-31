import { profile } from "../../data/profile";
import { experienceYears } from "../../utils/date";

/** Decorative notebook: a Python cell and an abstract chart. */
const Notebook = () => (
  <div className="notebook" aria-hidden="true">
    <div className="notebook__bar">
      <span /><span /><span />
      <em>analysis.ipynb</em>
    </div>
    <pre className="notebook__code">
<span className="tk-k">import</span> pandas <span className="tk-k">as</span> pd{"\n"}
{"\n"}df = pd.<span className="tk-v">read_csv</span>(<span className="tk-s">&quot;sales.csv&quot;</span>)
{"\n"}df = df.<span className="tk-v">drop_duplicates</span>()
{"\n"}df.<span className="tk-v">groupby</span>(<span className="tk-s">&quot;month&quot;</span>)[<span className="tk-s">&quot;sales&quot;</span>]
{"\n"}  .<span className="tk-v">sum</span>().<span className="tk-v">plot</span>(kind=<span className="tk-s">&quot;bar&quot;</span>)
    </pre>
    <svg className="notebook__chart" viewBox="0 0 320 150">
      {[42, 62, 54, 80, 72, 98, 118].map((h, i) => (
        <rect key={i} className="notebook__col" x={12 + i * 44} y={140 - h} width="28" height={h} rx="5" style={{ "--i": i }} />
      ))}
      <path className="notebook__line" d="M26 88 L70 68 L114 76 L158 50 L202 58 L246 32 L290 12" />
    </svg>
  </div>
);

const Portrait = () => (
  <>
    <div className="portrait__frame portrait__frame--fade">
      <img src={profile.photo} alt={`Portrait of ${profile.name}`} width="900" height="1125" fetchPriority="high" />
    </div>

    <div className="float-card float-card--tl">
      <span className="float-card__value">{experienceYears(profile.careerStart)}+</span>
      <span className="float-card__label">Years in data<br />&amp; training</span>
    </div>

    <div className="float-card float-card--br code-card" aria-hidden="true">
      <div className="code-card__dots"><span /><span /><span /></div>
      <pre>
<span className="tk-v">ajit</span> = {"{"}
{"\n"}  <span className="tk-s">&quot;role&quot;</span>: <span className="tk-s">&quot;Data &amp; AI&quot;</span>,
{"\n"}  <span className="tk-s">&quot;tools&quot;</span>: [<span className="tk-s">&quot;SQL&quot;</span>, <span className="tk-s">&quot;Power BI&quot;</span>],
{"\n"}  <span className="tk-s">&quot;teaching&quot;</span>: <span className="tk-b">True</span>,
{"\n"}{"}"}
      </pre>
    </div>
  </>
);

const HeroVisual = () => (
  <div className="hero__visual hero__anim" style={{ "--d": "200ms" }}>
    <div className="portrait">
      {profile.photo ? <Portrait /> : <Notebook />}
    </div>
  </div>
);

export default HeroVisual;
